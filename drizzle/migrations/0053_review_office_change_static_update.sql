CREATE OR REPLACE FUNCTION public.review_office_change(_change_id uuid, _approve boolean)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  c public.civic_data_pending_changes%ROWTYPE;
  s public.civic_data_sources%ROWTYPE;
  v_url text; v_party text; v_geoid text; v_title text; v_existing uuid; v_seats int; v_amt numeric; v_date date;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_office_reviewer(auth.uid()) THEN
    RAISE EXCEPTION 'Not authorized' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO c FROM public.civic_data_pending_changes WHERE id = _change_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Change not found'; END IF;
  IF c.status <> 'pending' THEN RAISE EXCEPTION 'Already reviewed'; END IF;

  IF NOT _approve THEN
    UPDATE public.civic_data_pending_changes SET status='rejected', reviewed_by=auth.uid(), reviewed_at=now() WHERE id=c.id;
    RETURN 'rejected';
  END IF;

  IF c.origin = 'manual' AND c.reported_by = auth.uid() AND public.office_reviewer_count() >= 2 THEN
    RAISE EXCEPTION 'Another admin or reviewer must approve an office you entered' USING ERRCODE = '42501';
  END IF;

  IF c.source_id IS NOT NULL THEN SELECT * INTO s FROM public.civic_data_sources WHERE id = c.source_id; END IF;

  IF c.target_table = 'civic_budgets' THEN
    v_url := COALESCE(NULLIF(c.proposed->>'source_url',''), s.source_url);
    IF c.field_changed = 'new_budget_line' THEN
      v_amt := (c.proposed->>'amount')::numeric;
      INSERT INTO public.civic_budgets (geoid, fiscal_year, department_or_fund, category, amount, revenue_or_expense, source_url, last_verified_at, data_source)
      VALUES (COALESCE(NULLIF(c.proposed->>'geoid',''), s.geoid), c.proposed->>'fiscal_year', c.proposed->>'department_or_fund',
              NULLIF(c.proposed->>'category',''), v_amt, c.proposed->>'revenue_or_expense', v_url, now(), COALESCE(s.label, 'admin'))
      ON CONFLICT (geoid, fiscal_year, lower(btrim(department_or_fund)), COALESCE(lower(btrim(category)), ''), revenue_or_expense)
      DO UPDATE SET amount = EXCLUDED.amount, source_url = EXCLUDED.source_url, last_verified_at = now(), data_source = EXCLUDED.data_source
      RETURNING id INTO v_existing;
      UPDATE public.civic_data_pending_changes SET target_id = v_existing WHERE id = c.id;
    ELSIF c.field_changed = 'amount' THEN
      IF c.target_id IS NULL THEN RAISE EXCEPTION 'This change has no budget line'; END IF;
      v_amt := NULLIF(regexp_replace(COALESCE(c.new_value,''), '[^0-9.]', '', 'g'), '')::numeric;
      IF v_amt IS NULL THEN RAISE EXCEPTION 'Add the right amount before you approve'; END IF;
      UPDATE public.civic_budgets SET amount = v_amt, source_url = COALESCE(v_url, source_url), last_verified_at = now() WHERE id = c.target_id;
    ELSE
      UPDATE public.civic_budgets SET last_verified_at = now() WHERE id = c.target_id;
    END IF;
  ELSIF c.target_table = 'civic_budget_calendar' THEN
    v_url := COALESCE(NULLIF(c.proposed->>'source_url',''), s.source_url);
    IF c.field_changed = 'new_milestone' THEN
      v_date := (c.proposed->>'milestone_date')::date;
      INSERT INTO public.civic_budget_calendar (geoid, fiscal_year, milestone, milestone_date, label, source_url, last_verified_at)
      VALUES (COALESCE(NULLIF(c.proposed->>'geoid',''), s.geoid), c.proposed->>'fiscal_year', c.proposed->>'milestone', v_date,
              NULLIF(c.proposed->>'label',''), v_url, now())
      ON CONFLICT (geoid, fiscal_year, milestone, milestone_date)
      DO UPDATE SET label = COALESCE(EXCLUDED.label, civic_budget_calendar.label), source_url = EXCLUDED.source_url, last_verified_at = now()
      RETURNING id INTO v_existing;
      UPDATE public.civic_data_pending_changes SET target_id = v_existing WHERE id = c.id;
    ELSIF c.field_changed = 'milestone_date' THEN
      UPDATE public.civic_budget_calendar SET milestone_date = c.new_value::date, source_url = COALESCE(v_url, source_url), last_verified_at = now() WHERE id = c.target_id;
    ELSE
      UPDATE public.civic_budget_calendar SET last_verified_at = now() WHERE id = c.target_id;
    END IF;
  ELSIF c.target_table = 'race_candidates' THEN
    v_party := lower(COALESCE(c.proposed->>'party', ''));
    v_party := CASE WHEN v_party LIKE 'dem%' THEN 'democrat' WHEN v_party LIKE 'rep%' THEN 'republican'
                    WHEN v_party LIKE 'non%' THEN 'nonpartisan' ELSE 'independent' END;
    IF c.field_changed = 'new_candidate' THEN
      INSERT INTO public.race_candidates (race_id, name, party, is_incumbent, status)
      VALUES (c.contest_ref, c.proposed->>'name', v_party, COALESCE((c.proposed->>'is_incumbent')::boolean, false), 'active');
    ELSIF c.field_changed = 'party' THEN
      UPDATE public.race_candidates SET party = v_party, updated_at = now() WHERE id = c.candidate_id;
    ELSIF c.field_changed = 'withdrawn' THEN
      UPDATE public.race_candidates SET status = 'withdrew', updated_at = now() WHERE id = c.candidate_id;
    END IF;
  ELSIF c.target_table = 'ballot_candidates' THEN
    IF c.field_changed = 'new_candidate' THEN
      INSERT INTO public.ballot_candidates (contest_id, name, party, is_incumbent, source_url, sort_order)
      VALUES (c.contest_ref, c.proposed->>'name', NULLIF(c.proposed->>'party',''),
              COALESCE((c.proposed->>'is_incumbent')::boolean, false), s.source_url,
              COALESCE((SELECT max(sort_order) + 1 FROM public.ballot_candidates WHERE contest_id = c.contest_ref), 0));
    ELSIF c.field_changed = 'party' THEN
      UPDATE public.ballot_candidates SET party = c.new_value, source_url = COALESCE(s.source_url, source_url), updated_at = now() WHERE id = c.candidate_id;
    ELSIF c.field_changed = 'withdrawn' THEN
      UPDATE public.ballot_candidates SET withdrawn_at = now(), updated_at = now() WHERE id = c.candidate_id;
    END IF;
  ELSE
    v_url := COALESCE(c.proposed->>'source_url', s.source_url, (SELECT source_url FROM public.civic_offices WHERE id = c.office_id));
    IF c.office_id IS NULL THEN
      IF c.proposed IS NULL OR COALESCE(c.proposed->>'office_title','') = '' THEN
        RAISE EXCEPTION 'This change has no office to add';
      END IF;
      v_geoid := COALESCE(NULLIF(c.proposed->>'geoid',''), s.geoid);
      v_title := c.proposed->>'office_title';
      SELECT count(*) INTO v_seats FROM public.civic_offices
        WHERE geoid IS NOT DISTINCT FROM v_geoid AND norm_office_title(office_title) = norm_office_title(v_title);
      IF v_seats = 1 THEN
        SELECT id INTO v_existing FROM public.civic_offices
          WHERE geoid IS NOT DISTINCT FROM v_geoid AND norm_office_title(office_title) = norm_office_title(v_title);
      ELSIF v_seats > 1 THEN
        SELECT id INTO v_existing FROM public.civic_offices
          WHERE geoid IS NOT DISTINCT FROM v_geoid AND norm_office_title(office_title) = norm_office_title(v_title)
            AND norm_office_title(current_holder) = norm_office_title(c.proposed->>'current_holder') LIMIT 1;
        IF v_existing IS NULL THEN
          RAISE EXCEPTION 'This office has more than one seat. Update the right seat by hand.';
        END IF;
      END IF;
      IF v_existing IS NOT NULL THEN
        UPDATE public.civic_offices SET
          current_holder = c.proposed->>'current_holder',
          term_end = COALESCE(NULLIF(c.proposed->>'term_end',''), term_end),
          source_url = COALESCE(v_url, source_url),
          last_verified_at = now(), updated_at = now()
        WHERE id = v_existing;
        UPDATE public.civic_data_pending_changes SET office_id = v_existing WHERE id = c.id;
      ELSE
        INSERT INTO public.civic_offices (geoid, office_title, jurisdiction_level, current_holder, term_end, data_source, source_url, last_verified_at, district_type, district_code)
        VALUES (v_geoid, v_title,
                CASE WHEN v_geoid ~ '^\d{5}$' THEN 'county' ELSE COALESCE(NULLIF(c.proposed->>'jurisdiction_level',''), s.jurisdiction_level) END,
                c.proposed->>'current_holder', c.proposed->>'term_end',
                COALESCE(NULLIF(c.proposed->>'data_source',''), s.label, 'admin'), v_url, now(),
                NULLIF(c.proposed->>'district_type',''), NULLIF(c.proposed->>'district_code',''));
      END IF;
    ELSIF c.field_changed IN ('current_holder','office_title','term_end','district_type','district_code') THEN
      UPDATE public.civic_offices SET
        current_holder = CASE WHEN c.field_changed = 'current_holder' THEN NULLIF(c.new_value,'') ELSE current_holder END,
        office_title = CASE WHEN c.field_changed = 'office_title' THEN NULLIF(c.new_value,'') ELSE office_title END,
        term_end = CASE WHEN c.field_changed = 'term_end' THEN NULLIF(c.new_value,'') ELSE term_end END,
        district_type = CASE WHEN c.field_changed = 'district_type' THEN NULLIF(c.new_value,'') ELSE district_type END,
        district_code = CASE WHEN c.field_changed = 'district_code' THEN NULLIF(c.new_value,'') ELSE district_code END,
        last_verified_at = now(), source_url = COALESCE(v_url, source_url)
      WHERE id = c.office_id;
      IF c.field_changed = 'district_code' AND COALESCE(c.proposed->>'district_type','') <> '' THEN
        UPDATE public.civic_offices SET district_type = c.proposed->>'district_type' WHERE id = c.office_id;
      END IF;
    ELSE
      UPDATE public.civic_offices SET last_verified_at = now() WHERE id = c.office_id;
    END IF;
  END IF;

  UPDATE public.civic_data_pending_changes SET status='approved', reviewed_by=auth.uid(), reviewed_at=now() WHERE id=c.id;
  RETURN 'approved';
END $function$;

REVOKE EXECUTE ON FUNCTION public.review_office_change(uuid, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.review_office_change(uuid, boolean) TO authenticated, service_role;