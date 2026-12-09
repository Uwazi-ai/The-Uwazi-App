export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      address_geocode_log: {
        Row: {
          created_at: string
          geocoder: string
          id: string
          matched: boolean
          quality: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          geocoder: string
          id?: string
          matched?: boolean
          quality?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          geocoder?: string
          id?: string
          matched?: boolean
          quality?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      address_update_log: {
        Row: {
          created_at: string | null
          id: string
          new_address: string | null
          new_zip: string | null
          old_address: string | null
          old_zip: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          new_address?: string | null
          new_zip?: string | null
          old_address?: string | null
          old_zip?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          new_address?: string | null
          new_zip?: string | null
          old_address?: string | null
          old_zip?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_chats: {
        Row: {
          confidence_score: number | null
          created_at: string
          id: string
          prompt: string
          response: string | null
          saved: boolean
          sources: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence_score?: number | null
          created_at?: string
          id?: string
          prompt: string
          response?: string | null
          saved?: boolean
          sources?: Json | null
          user_id: string
        }
        Update: {
          confidence_score?: number | null
          created_at?: string
          id?: string
          prompt?: string
          response?: string | null
          saved?: boolean
          sources?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      ask_calibration_state: {
        Row: {
          last_prompt_at: string | null
          pending_question: string | null
          pending_session_id: string | null
          pending_since: string | null
          turns_since_prompt: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          last_prompt_at?: string | null
          pending_question?: string | null
          pending_session_id?: string | null
          pending_since?: string | null
          turns_since_prompt?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          last_prompt_at?: string | null
          pending_question?: string | null
          pending_session_id?: string | null
          pending_since?: string | null
          turns_since_prompt?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ask_usage: {
        Row: {
          count: number
          updated_at: string
          user_id: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          updated_at?: string
          user_id: string
          window_start?: string
        }
        Update: {
          count?: number
          updated_at?: string
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      ask_uwazi_model_log: {
        Row: {
          created_at: string
          duration_ms: number | null
          error_message: string | null
          error_type: string | null
          id: string
          input_tokens: number
          model_id: string | null
          model_source: string
          output_tokens: number
          session_id: string | null
          success: boolean
          tools_used: string[]
          upstream_status: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          error_type?: string | null
          id?: string
          input_tokens?: number
          model_id?: string | null
          model_source?: string
          output_tokens?: number
          session_id?: string | null
          success?: boolean
          tools_used?: string[]
          upstream_status?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          error_type?: string | null
          id?: string
          input_tokens?: number
          model_id?: string | null
          model_source?: string
          output_tokens?: number
          session_id?: string | null
          success?: boolean
          tools_used?: string[]
          upstream_status?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      ask_uwazi_sessions: {
        Row: {
          created_at: string | null
          id: string
          messages: NonNullable<Json>
          updated_at: string | null
          user_id: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          messages?: NonNullable<Json>
          updated_at?: string | null
          user_id: string
          zip_code?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          messages?: NonNullable<Json>
          updated_at?: string | null
          user_id?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      autocab_operations: {
        Row: {
          actor: string
          booking_id: string | null
          created_at: string
          expires_at: string
          fingerprint: string
          id: string
          mode: string
          quote: Json | null
          ride_ids: string[]
          state: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          booking_id?: string | null
          created_at?: string
          expires_at?: string
          fingerprint: string
          id?: string
          mode: string
          quote?: Json | null
          ride_ids: string[]
          state?: string
        }
        Update: {
          actor?: string
          booking_id?: string | null
          created_at?: string
          expires_at?: string
          fingerprint?: string
          id?: string
          mode?: string
          quote?: Json | null
          ride_ids?: string[]
          state?: string
        }
        Relationships: []
      }
      autocab_poll_cache: {
        Row: {
          booking_id: string
          data: NonNullable<Json>
          failures: number
          next_poll_at: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          data?: NonNullable<Json>
          failures?: number
          next_poll_at?: string
          updated_at?: string | null
        }
        Update: {
          booking_id?: string
          data?: NonNullable<Json>
          failures?: number
          next_poll_at?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      backup_runs: {
        Row: {
          error: string | null
          finished_at: string | null
          folder: string | null
          id: string
          started_at: string
          status: string
          table_counts: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          error?: string | null
          finished_at?: string | null
          folder?: string | null
          id?: string
          started_at?: string
          status?: string
          table_counts?: NonNullable<Json>
        }
        Update: {
          error?: string | null
          finished_at?: string | null
          folder?: string | null
          id?: string
          started_at?: string
          status?: string
          table_counts?: NonNullable<Json>
        }
        Relationships: []
      }
      badges: {
        Row: {
          art_key: string | null
          art_tone: string | null
          description: string | null
          emoji: string | null
          icon_url: string | null
          id: string
          name: string
          rarity: string | null
          rule: NonNullable<Json>
          slug: string
          track_id: string | null
          unlock_condition: string | null
          xp_reward: number | null
          xp_value: number | null
        }
        ComputedFields: never
        Insert: {
          art_key?: string | null
          art_tone?: string | null
          description?: string | null
          emoji?: string | null
          icon_url?: string | null
          id?: string
          name: string
          rarity?: string | null
          rule?: NonNullable<Json>
          slug: string
          track_id?: string | null
          unlock_condition?: string | null
          xp_reward?: number | null
          xp_value?: number | null
        }
        Update: {
          art_key?: string | null
          art_tone?: string | null
          description?: string | null
          emoji?: string | null
          icon_url?: string | null
          id?: string
          name?: string
          rarity?: string | null
          rule?: NonNullable<Json>
          slug?: string
          track_id?: string | null
          unlock_condition?: string | null
          xp_reward?: number | null
          xp_value?: number | null
        }
        Relationships: []
      }
      ballot_candidates: {
        Row: {
          bio: string | null
          contest_id: string
          created_at: string
          id: string
          is_incumbent: boolean | null
          name: string
          party: string | null
          sort_order: number
          source_url: string
          updated_at: string
          website: string | null
          withdrawn_at: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          contest_id: string
          created_at?: string
          id?: string
          is_incumbent?: boolean | null
          name: string
          party?: string | null
          sort_order?: number
          source_url: string
          updated_at?: string
          website?: string | null
          withdrawn_at?: string | null
        }
        Update: {
          bio?: string | null
          contest_id?: string
          created_at?: string
          id?: string
          is_incumbent?: boolean | null
          name?: string
          party?: string | null
          sort_order?: number
          source_url?: string
          updated_at?: string
          website?: string | null
          withdrawn_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ballot_candidates_contest_id_fkey"
            columns: ["contest_id"]
            isOneToOne: false
            referencedRelation: "ballot_contests"
            referencedColumns: ["id"]
          },
        ]
      }
      ballot_contests: {
        Row: {
          authority_key: string | null
          contest_type: string
          created_at: string
          district_id: string | null
          district_type: string | null
          election_date: string
          fiscal_note: string | null
          id: string
          measure_full_text_url: string | null
          measure_summary: string | null
          measure_title: string
          no_means: string | null
          office_name: string | null
          opponents_say: string | null
          party: string | null
          plain_summary: string | null
          review_note: string | null
          scope_counties: string[] | null
          scope_district_id: string | null
          scope_district_type: string | null
          scope_level: string | null
          scope_note: string | null
          sort_order: number
          source_name: string | null
          source_url: string | null
          state: string
          status_note: string | null
          supporters_say: string | null
          updated_at: string
          verification_status: string
          verified_at: string | null
          verified_by: string | null
          vote_for: number
          yes_means: string | null
        }
        ComputedFields: never
        Insert: {
          authority_key?: string | null
          contest_type?: string
          created_at?: string
          district_id?: string | null
          district_type?: string | null
          election_date: string
          fiscal_note?: string | null
          id?: string
          measure_full_text_url?: string | null
          measure_summary?: string | null
          measure_title: string
          no_means?: string | null
          office_name?: string | null
          opponents_say?: string | null
          party?: string | null
          plain_summary?: string | null
          review_note?: string | null
          scope_counties?: string[] | null
          scope_district_id?: string | null
          scope_district_type?: string | null
          scope_level?: string | null
          scope_note?: string | null
          sort_order?: number
          source_name?: string | null
          source_url?: string | null
          state: string
          status_note?: string | null
          supporters_say?: string | null
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
          vote_for?: number
          yes_means?: string | null
        }
        Update: {
          authority_key?: string | null
          contest_type?: string
          created_at?: string
          district_id?: string | null
          district_type?: string | null
          election_date?: string
          fiscal_note?: string | null
          id?: string
          measure_full_text_url?: string | null
          measure_summary?: string | null
          measure_title?: string
          no_means?: string | null
          office_name?: string | null
          opponents_say?: string | null
          party?: string | null
          plain_summary?: string | null
          review_note?: string | null
          scope_counties?: string[] | null
          scope_district_id?: string | null
          scope_district_type?: string | null
          scope_level?: string | null
          scope_note?: string | null
          sort_order?: number
          source_name?: string | null
          source_url?: string | null
          state?: string
          status_note?: string | null
          supporters_say?: string | null
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
          vote_for?: number
          yes_means?: string | null
        }
        Relationships: []
      }
      ballot_crawl_findings: {
        Row: {
          apply_error: string | null
          contest_id: string | null
          created_at: string
          finding_key: string
          finding_type: string
          id: string
          last_seen_at: string
          proposed: NonNullable<Json>
          related_contest_ids: string[]
          reviewed_at: string | null
          reviewed_by: string | null
          run_id: string | null
          safe: boolean
          staged_contest_id: string | null
          status: string
          summary: string
        }
        ComputedFields: never
        Insert: {
          apply_error?: string | null
          contest_id?: string | null
          created_at?: string
          finding_key: string
          finding_type: string
          id?: string
          last_seen_at?: string
          proposed?: NonNullable<Json>
          related_contest_ids?: string[]
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id?: string | null
          safe?: boolean
          staged_contest_id?: string | null
          status?: string
          summary: string
        }
        Update: {
          apply_error?: string | null
          contest_id?: string | null
          created_at?: string
          finding_key?: string
          finding_type?: string
          id?: string
          last_seen_at?: string
          proposed?: NonNullable<Json>
          related_contest_ids?: string[]
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id?: string | null
          safe?: boolean
          staged_contest_id?: string | null
          status?: string
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "ballot_crawl_findings_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "ballot_crawl_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      ballot_crawl_runs: {
        Row: {
          error: string | null
          finished_at: string | null
          id: string
          started_at: string
          started_by: string | null
          status: string
          summary: NonNullable<Json>
          trigger: string
        }
        ComputedFields: never
        Insert: {
          error?: string | null
          finished_at?: string | null
          id?: string
          started_at?: string
          started_by?: string | null
          status?: string
          summary?: NonNullable<Json>
          trigger?: string
        }
        Update: {
          error?: string | null
          finished_at?: string | null
          id?: string
          started_at?: string
          started_by?: string | null
          status?: string
          summary?: NonNullable<Json>
          trigger?: string
        }
        Relationships: []
      }
      ballot_crawl_sources: {
        Row: {
          active: boolean
          authority: string
          created_at: string
          discovered: boolean
          id: string
          kind: string
          label: string
          last_changed_at: string | null
          last_contest_count: number | null
          last_error: string | null
          last_fetched_at: string | null
          last_hash: string | null
          last_status: string | null
          resolved_url: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          authority: string
          created_at?: string
          discovered?: boolean
          id?: string
          kind?: string
          label: string
          last_changed_at?: string | null
          last_contest_count?: number | null
          last_error?: string | null
          last_fetched_at?: string | null
          last_hash?: string | null
          last_status?: string | null
          resolved_url?: string | null
          url: string
        }
        Update: {
          active?: boolean
          authority?: string
          created_at?: string
          discovered?: boolean
          id?: string
          kind?: string
          label?: string
          last_changed_at?: string | null
          last_contest_count?: number | null
          last_error?: string | null
          last_fetched_at?: string | null
          last_hash?: string | null
          last_status?: string | null
          resolved_url?: string | null
          url?: string
        }
        Relationships: []
      }
      ballot_help_requests: {
        Row: {
          answered_at: string | null
          answered_by: string | null
          answered_note: string | null
          city_or_zip: string
          consent_at: string
          created_at: string
          id: string
          reply_email: string
          state_code: string
          status: string
          street_address: string | null
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          answered_by?: string | null
          answered_note?: string | null
          city_or_zip: string
          consent_at: string
          created_at?: string
          id?: string
          reply_email: string
          state_code: string
          status?: string
          street_address?: string | null
        }
        Update: {
          answered_at?: string | null
          answered_by?: string | null
          answered_note?: string | null
          city_or_zip?: string
          consent_at?: string
          created_at?: string
          id?: string
          reply_email?: string
          state_code?: string
          status?: string
          street_address?: string | null
        }
        Relationships: []
      }
      ballot_items: {
        Row: {
          created_at: string
          description: string | null
          district: string | null
          election_id: string
          id: string
          no_summary: string | null
          office_or_measure: string
          plain_language_summary: string | null
          source_url: string | null
          updated_at: string
          yes_summary: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          district?: string | null
          election_id: string
          id?: string
          no_summary?: string | null
          office_or_measure: string
          plain_language_summary?: string | null
          source_url?: string | null
          updated_at?: string
          yes_summary?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          district?: string | null
          election_id?: string
          id?: string
          no_summary?: string | null
          office_or_measure?: string
          plain_language_summary?: string | null
          source_url?: string | null
          updated_at?: string
          yes_summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ballot_items_election_id_fkey"
            columns: ["election_id"]
            isOneToOne: false
            referencedRelation: "elections"
            referencedColumns: ["id"]
          },
        ]
      }
      ballot_selections: {
        Row: {
          candidate_or_choice: string | null
          created_at: string | null
          election_id: string | null
          id: string
          race_id: string | null
          updated_at: string | null
          user_id: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          candidate_or_choice?: string | null
          created_at?: string | null
          election_id?: string | null
          id?: string
          race_id?: string | null
          updated_at?: string | null
          user_id: string
          zip_code?: string | null
        }
        Update: {
          candidate_or_choice?: string | null
          created_at?: string | null
          election_id?: string | null
          id?: string
          race_id?: string | null
          updated_at?: string | null
          user_id?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      ballot_staged_candidates: {
        Row: {
          id: string
          name: string
          party: string | null
          printed_order: number
          staged_contest_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          party?: string | null
          printed_order?: number
          staged_contest_id: string
        }
        Update: {
          id?: string
          name?: string
          party?: string | null
          printed_order?: number
          staged_contest_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ballot_staged_candidates_staged_contest_id_fkey"
            columns: ["staged_contest_id"]
            isOneToOne: false
            referencedRelation: "ballot_staged_contests"
            referencedColumns: ["id"]
          },
        ]
      }
      ballot_staged_contests: {
        Row: {
          ballot_question: string | null
          content_hash: string
          contest_type: string
          created_at: string
          district: string | null
          fetched_at: string
          has_write_in: boolean
          id: string
          no_statement: string | null
          printed_order: number
          run_id: string
          source_id: string
          source_name: string
          source_url: string
          title: string
          vote_for: number | null
          yes_statement: string | null
        }
        ComputedFields: never
        Insert: {
          ballot_question?: string | null
          content_hash: string
          contest_type: string
          created_at?: string
          district?: string | null
          fetched_at: string
          has_write_in?: boolean
          id?: string
          no_statement?: string | null
          printed_order?: number
          run_id: string
          source_id: string
          source_name: string
          source_url: string
          title: string
          vote_for?: number | null
          yes_statement?: string | null
        }
        Update: {
          ballot_question?: string | null
          content_hash?: string
          contest_type?: string
          created_at?: string
          district?: string | null
          fetched_at?: string
          has_write_in?: boolean
          id?: string
          no_statement?: string | null
          printed_order?: number
          run_id?: string
          source_id?: string
          source_name?: string
          source_url?: string
          title?: string
          vote_for?: number | null
          yes_statement?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ballot_staged_contests_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "ballot_crawl_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ballot_staged_contests_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "ballot_crawl_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      ballot_verification_log: {
        Row: {
          actor_id: string
          contest_id: string
          created_at: string
          id: string
          new_status: string
          note: string | null
          old_status: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          contest_id: string
          created_at?: string
          id?: string
          new_status: string
          note?: string | null
          old_status?: string | null
        }
        Update: {
          actor_id?: string
          contest_id?: string
          created_at?: string
          id?: string
          new_status?: string
          note?: string | null
          old_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ballot_verification_log_contest_id_fkey"
            columns: ["contest_id"]
            isOneToOne: false
            referencedRelation: "ballot_contests"
            referencedColumns: ["id"]
          },
        ]
      }
      ballotpedia_ballot_measures: {
        Row: {
          ballotpedia_url: string | null
          city: string | null
          county: string | null
          election_date: string | null
          election_year: number | null
          expires_at: string | null
          full_text_url: string | null
          id: string
          jurisdiction_level: string | null
          measure_number: string | null
          measure_type: string | null
          no_pct: number | null
          no_votes: number | null
          result: string | null
          scraped_at: string | null
          state_code: string | null
          summary: string | null
          title: string
          yes_pct: number | null
          yes_votes: number | null
        }
        ComputedFields: never
        Insert: {
          ballotpedia_url?: string | null
          city?: string | null
          county?: string | null
          election_date?: string | null
          election_year?: number | null
          expires_at?: string | null
          full_text_url?: string | null
          id?: string
          jurisdiction_level?: string | null
          measure_number?: string | null
          measure_type?: string | null
          no_pct?: number | null
          no_votes?: number | null
          result?: string | null
          scraped_at?: string | null
          state_code?: string | null
          summary?: string | null
          title: string
          yes_pct?: number | null
          yes_votes?: number | null
        }
        Update: {
          ballotpedia_url?: string | null
          city?: string | null
          county?: string | null
          election_date?: string | null
          election_year?: number | null
          expires_at?: string | null
          full_text_url?: string | null
          id?: string
          jurisdiction_level?: string | null
          measure_number?: string | null
          measure_type?: string | null
          no_pct?: number | null
          no_votes?: number | null
          result?: string | null
          scraped_at?: string | null
          state_code?: string | null
          summary?: string | null
          title?: string
          yes_pct?: number | null
          yes_votes?: number | null
        }
        Relationships: []
      }
      ballotpedia_candidates: {
        Row: {
          ballotpedia_url: string | null
          campaign_website: string | null
          city: string | null
          district: string | null
          election_date: string | null
          election_name: string | null
          election_type: string | null
          election_year: number | null
          expires_at: string | null
          id: string
          incumbent: boolean | null
          name: string
          office: string
          office_level: string | null
          party: string | null
          party_color: string | null
          scraped_at: string | null
          state_code: string | null
          withdrew: boolean | null
        }
        ComputedFields: never
        Insert: {
          ballotpedia_url?: string | null
          campaign_website?: string | null
          city?: string | null
          district?: string | null
          election_date?: string | null
          election_name?: string | null
          election_type?: string | null
          election_year?: number | null
          expires_at?: string | null
          id?: string
          incumbent?: boolean | null
          name: string
          office: string
          office_level?: string | null
          party?: string | null
          party_color?: string | null
          scraped_at?: string | null
          state_code?: string | null
          withdrew?: boolean | null
        }
        Update: {
          ballotpedia_url?: string | null
          campaign_website?: string | null
          city?: string | null
          district?: string | null
          election_date?: string | null
          election_name?: string | null
          election_type?: string | null
          election_year?: number | null
          expires_at?: string | null
          id?: string
          incumbent?: boolean | null
          name?: string
          office?: string
          office_level?: string | null
          party?: string | null
          party_color?: string | null
          scraped_at?: string | null
          state_code?: string | null
          withdrew?: boolean | null
        }
        Relationships: []
      }
      ballotpedia_elections: {
        Row: {
          ballotpedia_url: string | null
          city: string | null
          election_date: string
          election_name: string
          election_type: string | null
          election_year: number | null
          expires_at: string | null
          id: string
          is_upcoming: boolean | null
          scraped_at: string | null
          state_code: string | null
        }
        ComputedFields: never
        Insert: {
          ballotpedia_url?: string | null
          city?: string | null
          election_date: string
          election_name: string
          election_type?: string | null
          election_year?: number | null
          expires_at?: string | null
          id?: string
          is_upcoming?: boolean | null
          scraped_at?: string | null
          state_code?: string | null
        }
        Update: {
          ballotpedia_url?: string | null
          city?: string | null
          election_date?: string
          election_name?: string
          election_type?: string | null
          election_year?: number | null
          expires_at?: string | null
          id?: string
          is_upcoming?: boolean | null
          scraped_at?: string | null
          state_code?: string | null
        }
        Relationships: []
      }
      ballotpedia_officials: {
        Row: {
          assumed_office: string | null
          ballotpedia_url: string | null
          city: string | null
          district: string | null
          expires_at: string | null
          id: string
          name: string
          office: string
          party: string | null
          photo_url: string | null
          scraped_at: string | null
          state_code: string | null
          term_ends: string | null
        }
        ComputedFields: never
        Insert: {
          assumed_office?: string | null
          ballotpedia_url?: string | null
          city?: string | null
          district?: string | null
          expires_at?: string | null
          id?: string
          name: string
          office: string
          party?: string | null
          photo_url?: string | null
          scraped_at?: string | null
          state_code?: string | null
          term_ends?: string | null
        }
        Update: {
          assumed_office?: string | null
          ballotpedia_url?: string | null
          city?: string | null
          district?: string | null
          expires_at?: string | null
          id?: string
          name?: string
          office?: string
          party?: string | null
          photo_url?: string | null
          scraped_at?: string | null
          state_code?: string | null
          term_ends?: string | null
        }
        Relationships: []
      }
      ballotpedia_scraper_log: {
        Row: {
          city: string | null
          completed_at: string | null
          error_message: string | null
          id: string
          job_type: string | null
          records_scraped: number | null
          started_at: string | null
          state_code: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          completed_at?: string | null
          error_message?: string | null
          id?: string
          job_type?: string | null
          records_scraped?: number | null
          started_at?: string | null
          state_code?: string | null
          status?: string | null
        }
        Update: {
          city?: string | null
          completed_at?: string | null
          error_message?: string | null
          id?: string
          job_type?: string | null
          records_scraped?: number | null
          started_at?: string | null
          state_code?: string | null
          status?: string | null
        }
        Relationships: []
      }
      beta_feedback: {
        Row: {
          category: string
          created_at: string
          email: string | null
          id: string
          message: string
          page_url: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          email?: string | null
          id?: string
          message: string
          page_url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          email?: string | null
          id?: string
          message?: string
          page_url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      campaign_recipients: {
        Row: {
          campaign_id: string | null
          clicked_at: string | null
          created_at: string | null
          email: string | null
          failed_reason: string | null
          id: string
          opened_at: string | null
          phone_number: string | null
          sent_at: string | null
          status: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          clicked_at?: string | null
          created_at?: string | null
          email?: string | null
          failed_reason?: string | null
          id?: string
          opened_at?: string | null
          phone_number?: string | null
          sent_at?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          campaign_id?: string | null
          clicked_at?: string | null
          created_at?: string | null
          email?: string | null
          failed_reason?: string | null
          id?: string
          opened_at?: string | null
          phone_number?: string | null
          sent_at?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "outreach_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      candidates: {
        Row: {
          bio: string | null
          created_at: string
          district: string | null
          endorsements_data: Json | null
          id: string
          name: string
          office: string
          party: string | null
          photo_url: string | null
          platform_summary: string | null
          simplified_bio: string | null
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          district?: string | null
          endorsements_data?: Json | null
          id?: string
          name: string
          office: string
          party?: string | null
          photo_url?: string | null
          platform_summary?: string | null
          simplified_bio?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          district?: string | null
          endorsements_data?: Json | null
          id?: string
          name?: string
          office?: string
          party?: string | null
          photo_url?: string | null
          platform_summary?: string | null
          simplified_bio?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      challenge_progress: {
        Row: {
          challenge_id: string
          count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          challenge_id?: string
          count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_progress_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      challenges: {
        Row: {
          active: boolean
          badge_id: string | null
          counts_what: string
          created_at: string
          created_by: string | null
          description: string | null
          ended_at: string | null
          ends_at: string
          id: string
          scope: string
          starts_at: string
          title: string
          updated_at: string
          winner_badge_id: string | null
          winning_zip: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          badge_id?: string | null
          counts_what: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ended_at?: string | null
          ends_at: string
          id?: string
          scope?: string
          starts_at?: string
          title: string
          updated_at?: string
          winner_badge_id?: string | null
          winning_zip?: string | null
        }
        Update: {
          active?: boolean
          badge_id?: string | null
          counts_what?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ended_at?: string | null
          ends_at?: string
          id?: string
          scope?: string
          starts_at?: string
          title?: string
          updated_at?: string
          winner_badge_id?: string | null
          winning_zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "challenges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenges_winner_badge_id_fkey"
            columns: ["winner_badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      city_onboarding: {
        Row: {
          county_geoid: string | null
          discovered_at: string | null
          first_requested_at: string
          id: string
          last_error: string | null
          notes: string | null
          notified_at: string | null
          place_geoid: string
          place_name: string | null
          proposed_sources: NonNullable<Json>
          requested_by_count: number
          reviewed_at: string | null
          reviewed_by: string | null
          school_district_geoid: string | null
          state: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          county_geoid?: string | null
          discovered_at?: string | null
          first_requested_at?: string
          id?: string
          last_error?: string | null
          notes?: string | null
          notified_at?: string | null
          place_geoid: string
          place_name?: string | null
          proposed_sources?: NonNullable<Json>
          requested_by_count?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_district_geoid?: string | null
          state?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          county_geoid?: string | null
          discovered_at?: string | null
          first_requested_at?: string
          id?: string
          last_error?: string | null
          notes?: string | null
          notified_at?: string | null
          place_geoid?: string
          place_name?: string | null
          proposed_sources?: NonNullable<Json>
          requested_by_count?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_district_geoid?: string | null
          state?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      civic_alerts: {
        Row: {
          alert_type: string | null
          created_at: string | null
          created_by: string
          id: string
          message: string
          recipient_count: number | null
          scheduled_at: string | null
          sent_at: string | null
          target_type: string | null
          target_zips: Json | null
          title: string
        }
        ComputedFields: never
        Insert: {
          alert_type?: string | null
          created_at?: string | null
          created_by: string
          id?: string
          message: string
          recipient_count?: number | null
          scheduled_at?: string | null
          sent_at?: string | null
          target_type?: string | null
          target_zips?: Json | null
          title: string
        }
        Update: {
          alert_type?: string | null
          created_at?: string | null
          created_by?: string
          id?: string
          message?: string
          recipient_count?: number | null
          scheduled_at?: string | null
          sent_at?: string | null
          target_type?: string | null
          target_zips?: Json | null
          title?: string
        }
        Relationships: []
      }
      civic_budget_calendar: {
        Row: {
          created_at: string
          fiscal_year: string
          geoid: string
          id: string
          label: string | null
          last_verified_at: string | null
          milestone: string
          milestone_date: string
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fiscal_year: string
          geoid: string
          id?: string
          label?: string | null
          last_verified_at?: string | null
          milestone: string
          milestone_date: string
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          fiscal_year?: string
          geoid?: string
          id?: string
          label?: string | null
          last_verified_at?: string | null
          milestone?: string
          milestone_date?: string
          source_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      civic_budgets: {
        Row: {
          amount: number
          category: string | null
          created_at: string
          data_source: string | null
          department_or_fund: string
          fiscal_year: string
          geoid: string
          id: string
          last_verified_at: string | null
          office_id: string | null
          revenue_or_expense: string
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string | null
          created_at?: string
          data_source?: string | null
          department_or_fund: string
          fiscal_year: string
          geoid: string
          id?: string
          last_verified_at?: string | null
          office_id?: string | null
          revenue_or_expense: string
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string
          data_source?: string | null
          department_or_fund?: string
          fiscal_year?: string
          geoid?: string
          id?: string
          last_verified_at?: string | null
          office_id?: string | null
          revenue_or_expense?: string
          source_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "civic_budgets_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "civic_offices"
            referencedColumns: ["id"]
          },
        ]
      }
      civic_confidence: {
        Row: {
          confidence_score: number
          id: string
          last_updated: string
          sample_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence_score: number
          id?: string
          last_updated?: string
          sample_count?: number
          user_id: string
        }
        Update: {
          confidence_score?: number
          id?: string
          last_updated?: string
          sample_count?: number
          user_id?: string
        }
        Relationships: []
      }
      civic_data_pending_changes: {
        Row: {
          candidate_id: string | null
          contest_ref: string | null
          data_type: string
          extracted_at: string
          field_changed: string
          id: string
          new_value: string | null
          note: string | null
          office_id: string | null
          old_value: string | null
          origin: string
          proposed: Json | null
          reported_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source_id: string | null
          status: string
          target_id: string | null
          target_table: string | null
        }
        ComputedFields: never
        Insert: {
          candidate_id?: string | null
          contest_ref?: string | null
          data_type?: string
          extracted_at?: string
          field_changed: string
          id?: string
          new_value?: string | null
          note?: string | null
          office_id?: string | null
          old_value?: string | null
          origin?: string
          proposed?: Json | null
          reported_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          status?: string
          target_id?: string | null
          target_table?: string | null
        }
        Update: {
          candidate_id?: string | null
          contest_ref?: string | null
          data_type?: string
          extracted_at?: string
          field_changed?: string
          id?: string
          new_value?: string | null
          note?: string | null
          office_id?: string | null
          old_value?: string | null
          origin?: string
          proposed?: Json | null
          reported_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          status?: string
          target_id?: string | null
          target_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "civic_office_pending_changes_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "civic_offices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "civic_office_pending_changes_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "civic_data_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "civic_office_pending_changes_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "civic_office_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      civic_data_sources: {
        Row: {
          active: boolean
          ballot_election_date: string | null
          ballot_state: string | null
          check_frequency_hours: number
          created_at: string
          data_type: string
          geoid: string | null
          id: string
          is_official: boolean
          jurisdiction_level: string | null
          kind: string
          label: string
          last_changed_at: string | null
          last_checked_at: string | null
          last_error: string | null
          last_page_text: string | null
          last_result: Json | null
          last_success_at: string | null
          race_id: string | null
          read_method: string | null
          source_health: string | null
          source_url: string
          target_table: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          ballot_election_date?: string | null
          ballot_state?: string | null
          check_frequency_hours?: number
          created_at?: string
          data_type?: string
          geoid?: string | null
          id?: string
          is_official?: boolean
          jurisdiction_level?: string | null
          kind?: string
          label: string
          last_changed_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          last_page_text?: string | null
          last_result?: Json | null
          last_success_at?: string | null
          race_id?: string | null
          read_method?: string | null
          source_health?: string | null
          source_url: string
          target_table?: string | null
        }
        Update: {
          active?: boolean
          ballot_election_date?: string | null
          ballot_state?: string | null
          check_frequency_hours?: number
          created_at?: string
          data_type?: string
          geoid?: string | null
          id?: string
          is_official?: boolean
          jurisdiction_level?: string | null
          kind?: string
          label?: string
          last_changed_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          last_page_text?: string | null
          last_result?: Json | null
          last_success_at?: string | null
          race_id?: string | null
          read_method?: string | null
          source_health?: string | null
          source_url?: string
          target_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "civic_office_sources_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "election_races"
            referencedColumns: ["id"]
          },
        ]
      }
      civic_impact_summary: {
        Row: {
          generated_at: string
          id: string
          period_end: string
          period_start: string
          state_code: string | null
          total_opt_ins: number
          total_registration_clicks: number
          total_registrations_completed: number
          total_sessions: number
          voter_file_matches: number
        }
        ComputedFields: never
        Insert: {
          generated_at?: string
          id?: string
          period_end: string
          period_start: string
          state_code?: string | null
          total_opt_ins?: number
          total_registration_clicks?: number
          total_registrations_completed?: number
          total_sessions?: number
          voter_file_matches?: number
        }
        Update: {
          generated_at?: string
          id?: string
          period_end?: string
          period_start?: string
          state_code?: string | null
          total_opt_ins?: number
          total_registration_clicks?: number
          total_registrations_completed?: number
          total_sessions?: number
          voter_file_matches?: number
        }
        Relationships: []
      }
      civic_journey_stages: {
        Row: {
          created_at: string
          id: string
          lab_track: string | null
          min_points: number
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lab_track?: string | null
          min_points: number
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          lab_track?: string | null
          min_points?: number
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "civic_journey_stages_lab_track_fkey"
            columns: ["lab_track"]
            isOneToOne: false
            referencedRelation: "lesson_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      civic_offices: {
        Row: {
          created_at: string
          current_holder: string | null
          data_source: string | null
          district_code: string | null
          district_type: string | null
          geoid: string | null
          id: string
          jurisdiction_level: string | null
          last_verified_at: string | null
          office_title: string
          seat_key: string
          source_url: string | null
          term_end: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_holder?: string | null
          data_source?: string | null
          district_code?: string | null
          district_type?: string | null
          geoid?: string | null
          id?: string
          jurisdiction_level?: string | null
          last_verified_at?: string | null
          office_title: string
          seat_key?: string
          source_url?: string | null
          term_end?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_holder?: string | null
          data_source?: string | null
          district_code?: string | null
          district_type?: string | null
          geoid?: string | null
          id?: string
          jurisdiction_level?: string | null
          last_verified_at?: string | null
          office_title?: string
          seat_key?: string
          source_url?: string | null
          term_end?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      civic_registrants: {
        Row: {
          address: Json | null
          created_at: string
          date_of_birth: string | null
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          matched_voter_file: boolean
          opt_in_partner: boolean
          opt_in_uwazi: boolean
          phone: string | null
          registration_status: string | null
          session_id: string | null
          source: string | null
          state_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: Json | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          matched_voter_file?: boolean
          opt_in_partner?: boolean
          opt_in_uwazi?: boolean
          phone?: string | null
          registration_status?: string | null
          session_id?: string | null
          source?: string | null
          state_code?: string | null
          updated_at?: string
        }
        Update: {
          address?: Json | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          matched_voter_file?: boolean
          opt_in_partner?: boolean
          opt_in_uwazi?: boolean
          phone?: string | null
          registration_status?: string | null
          session_id?: string | null
          source?: string | null
          state_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      civic_scores: {
        Row: {
          civic_literacy_score: number | null
          id: string
          lessons_completed: number | null
          quizzes_passed: number | null
          total_xp: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          civic_literacy_score?: number | null
          id?: string
          lessons_completed?: number | null
          quizzes_passed?: number | null
          total_xp?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          civic_literacy_score?: number | null
          id?: string
          lessons_completed?: number | null
          quizzes_passed?: number | null
          total_xp?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      civic_sessions: {
        Row: {
          anonymous_id: string
          completed_at: string | null
          county: string | null
          created_at: string
          id: string
          questions_asked: number
          registration_link_clicked: boolean
          registration_source: string | null
          state_code: string | null
          user_id: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_id: string
          completed_at?: string | null
          county?: string | null
          created_at?: string
          id?: string
          questions_asked?: number
          registration_link_clicked?: boolean
          registration_source?: string | null
          state_code?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          anonymous_id?: string
          completed_at?: string | null
          county?: string | null
          created_at?: string
          id?: string
          questions_asked?: number
          registration_link_clicked?: boolean
          registration_source?: string | null
          state_code?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      code_redemptions: {
        Row: {
          access_until: string
          code: string
          id: string
          redeemed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_until: string
          code: string
          id?: string
          redeemed_at?: string
          user_id: string
        }
        Update: {
          access_until?: string
          code?: string
          id?: string
          redeemed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "code_redemptions_code_fkey"
            columns: ["code"]
            isOneToOne: false
            referencedRelation: "redemption_codes"
            referencedColumns: ["code"]
          },
        ]
      }
      compass_budget_priorities: {
        Row: {
          allocation: NonNullable<Json>
          created_at: string
          id: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          allocation: NonNullable<Json>
          created_at?: string
          id?: string
          session_id: string
        }
        Update: {
          allocation?: NonNullable<Json>
          created_at?: string
          id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "compass_budget_priorities_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "compass_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      compass_demo_events: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          expires_at: string
          id: string
          label: string
          slug: string
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          expires_at: string
          id?: string
          label: string
          slug: string
          starts_at: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          expires_at?: string
          id?: string
          label?: string
          slug?: string
          starts_at?: string
        }
        Relationships: []
      }
      compass_demo_results: {
        Row: {
          completed_at: string
          duration_seconds: number
          event_id: string
          id: string
          persona_key: string
          top_issue_keys: string[]
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          duration_seconds: number
          event_id: string
          id?: string
          persona_key: string
          top_issue_keys?: string[]
        }
        Update: {
          completed_at?: string
          duration_seconds?: number
          event_id?: string
          id?: string
          persona_key?: string
          top_issue_keys?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "compass_demo_results_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "compass_demo_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compass_demo_results_persona_key_fkey"
            columns: ["persona_key"]
            isOneToOne: false
            referencedRelation: "compass_personas"
            referencedColumns: ["slug"]
          },
        ]
      }
      compass_dimensions: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      compass_facts: {
        Row: {
          active: boolean
          created_at: string
          dimension_id: string
          geoid: string | null
          id: string
          source_url: string
          text: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          dimension_id: string
          geoid?: string | null
          id?: string
          source_url: string
          text: string
        }
        Update: {
          active?: boolean
          created_at?: string
          dimension_id?: string
          geoid?: string | null
          id?: string
          source_url?: string
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "compass_facts_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "compass_dimensions"
            referencedColumns: ["id"]
          },
        ]
      }
      compass_office_matches: {
        Row: {
          created_at: string
          id: string
          match_score: number
          office_id: string
          policy_priorities: NonNullable<Json>
          reasoning: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          match_score: number
          office_id: string
          policy_priorities?: NonNullable<Json>
          reasoning: string
          session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          match_score?: number
          office_id?: string
          policy_priorities?: NonNullable<Json>
          reasoning?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "compass_office_matches_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "civic_offices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compass_office_matches_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "compass_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      compass_personas: {
        Row: {
          archetype_examples: string | null
          archetype_intro: string | null
          blind_spot: string
          color: string
          created_at: string
          icon_key: string
          is_public: boolean
          name: string
          next_step_lean: string
          one_line: string
          slug: string
          sort_order: number
          strength: string
          suggested_prompts: NonNullable<Json>
          top_dimension_slug: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archetype_examples?: string | null
          archetype_intro?: string | null
          blind_spot: string
          color: string
          created_at?: string
          icon_key: string
          is_public?: boolean
          name: string
          next_step_lean?: string
          one_line: string
          slug: string
          sort_order?: number
          strength: string
          suggested_prompts?: NonNullable<Json>
          top_dimension_slug?: string | null
          updated_at?: string
        }
        Update: {
          archetype_examples?: string | null
          archetype_intro?: string | null
          blind_spot?: string
          color?: string
          created_at?: string
          icon_key?: string
          is_public?: boolean
          name?: string
          next_step_lean?: string
          one_line?: string
          slug?: string
          sort_order?: number
          strength?: string
          suggested_prompts?: NonNullable<Json>
          top_dimension_slug?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      compass_questions: {
        Row: {
          active: boolean
          created_at: string
          dimension_id: string
          id: string
          order_index: number
          prompt_text: string
          reverse_scored: boolean
          weight: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          dimension_id: string
          id?: string
          order_index?: number
          prompt_text: string
          reverse_scored?: boolean
          weight?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          dimension_id?: string
          id?: string
          order_index?: number
          prompt_text?: string
          reverse_scored?: boolean
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "compass_questions_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "compass_dimensions"
            referencedColumns: ["id"]
          },
        ]
      }
      compass_responses: {
        Row: {
          answer_value: number
          created_at: string
          id: string
          question_id: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          answer_value: number
          created_at?: string
          id?: string
          question_id: string
          session_id: string
        }
        Update: {
          answer_value?: number
          created_at?: string
          id?: string
          question_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "compass_responses_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "compass_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compass_responses_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "compass_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      compass_results: {
        Row: {
          computed_at: string
          dimension_scores: NonNullable<Json>
          id: string
          session_id: string
          top_dimensions: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          dimension_scores?: NonNullable<Json>
          id?: string
          session_id: string
          top_dimensions?: NonNullable<Json>
        }
        Update: {
          computed_at?: string
          dimension_scores?: NonNullable<Json>
          id?: string
          session_id?: string
          top_dimensions?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "compass_results_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: true
            referencedRelation: "compass_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      compass_sessions: {
        Row: {
          completed_at: string | null
          district_geoid: string | null
          id: string
          locale: string | null
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          district_geoid?: string | null
          id?: string
          locale?: string | null
          started_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          district_geoid?: string | null
          id?: string
          locale?: string | null
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      district_boundaries: {
        Row: {
          active: boolean
          created_at: string
          district_code: string
          district_type: string
          geometry: unknown
          id: string
          import_batch_id: string | null
          jurisdiction_geoid: string | null
          last_verified_at: string | null
          name: string | null
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          district_code: string
          district_type: string
          geometry?: unknown
          id?: string
          import_batch_id?: string | null
          jurisdiction_geoid?: string | null
          last_verified_at?: string | null
          name?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          district_code?: string
          district_type?: string
          geometry?: unknown
          id?: string
          import_batch_id?: string | null
          jurisdiction_geoid?: string | null
          last_verified_at?: string | null
          name?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      driver_blocks: {
        Row: {
          active: boolean
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          start_time: string
        }
        Update: {
          active?: boolean
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          start_time?: string
        }
        Relationships: []
      }
      driver_location_points: {
        Row: {
          accuracy_m: number
          heading: number | null
          id: string
          lat: number
          lng: number
          received_at: string
          recorded_at: string
          session_id: string
          speed_mps: number | null
        }
        ComputedFields: never
        Insert: {
          accuracy_m: number
          heading?: number | null
          id?: string
          lat: number
          lng: number
          received_at?: string
          recorded_at: string
          session_id: string
          speed_mps?: number | null
        }
        Update: {
          accuracy_m?: number
          heading?: number | null
          id?: string
          lat?: number
          lng?: number
          received_at?: string
          recorded_at?: string
          session_id?: string
          speed_mps?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_location_points_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "driver_location_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_location_sessions: {
        Row: {
          consented_at: string | null
          created_at: string
          created_by: string
          expires_at: string
          id: string
          label: string
          last_seen_at: string | null
          revoked_at: string | null
          service_date: string
          stopped_at: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          consented_at?: string | null
          created_at?: string
          created_by: string
          expires_at: string
          id?: string
          label?: string
          last_seen_at?: string | null
          revoked_at?: string | null
          service_date: string
          stopped_at?: string | null
          token_hash: string
        }
        Update: {
          consented_at?: string | null
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          label?: string
          last_seen_at?: string | null
          revoked_at?: string | null
          service_date?: string
          stopped_at?: string | null
          token_hash?: string
        }
        Relationships: []
      }
      election_authorities: {
        Row: {
          county_name: string | null
          covers_note: string | null
          created_at: string
          display_name: string
          id: string
          key: string
          lookup_url: string | null
          phone: string | null
          poll_hours: string | null
          state: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          county_name?: string | null
          covers_note?: string | null
          created_at?: string
          display_name: string
          id?: string
          key: string
          lookup_url?: string | null
          phone?: string | null
          poll_hours?: string | null
          state: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          county_name?: string | null
          covers_note?: string | null
          created_at?: string
          display_name?: string
          id?: string
          key?: string
          lookup_url?: string | null
          phone?: string | null
          poll_hours?: string | null
          state?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      election_races: {
        Row: {
          ballotpedia_url: string | null
          created_at: string
          district: number | null
          election_date: string
          id: string
          is_partisan: boolean
          last_scraped_at: string | null
          office: string
          phase: string
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ballotpedia_url?: string | null
          created_at?: string
          district?: number | null
          election_date: string
          id?: string
          is_partisan?: boolean
          last_scraped_at?: string | null
          office: string
          phase?: string
          state: string
          updated_at?: string
        }
        Update: {
          ballotpedia_url?: string | null
          created_at?: string
          district?: number | null
          election_date?: string
          id?: string
          is_partisan?: boolean
          last_scraped_at?: string | null
          office?: string
          phase?: string
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      election_rules: {
        Row: {
          display_label: string
          election_date: string
          ends_at: string | null
          id: string
          jurisdiction: string | null
          rule_key: string
          source: string
          starts_at: string | null
          state_code: string
          updated_at: string | null
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          display_label: string
          election_date: string
          ends_at?: string | null
          id?: string
          jurisdiction?: string | null
          rule_key: string
          source: string
          starts_at?: string | null
          state_code: string
          updated_at?: string | null
          verified?: boolean
        }
        Update: {
          display_label?: string
          election_date?: string
          ends_at?: string | null
          id?: string
          jurisdiction?: string | null
          rule_key?: string
          source?: string
          starts_at?: string | null
          state_code?: string
          updated_at?: string | null
          verified?: boolean
        }
        Relationships: []
      }
      elections: {
        Row: {
          absentee_deadline: string | null
          created_at: string
          description: string | null
          early_voting_end: string | null
          early_voting_start: string | null
          election_date: string
          id: string
          jurisdiction: string
          registration_deadline: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          absentee_deadline?: string | null
          created_at?: string
          description?: string | null
          early_voting_end?: string | null
          early_voting_start?: string | null
          election_date: string
          id?: string
          jurisdiction: string
          registration_deadline?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          absentee_deadline?: string | null
          created_at?: string
          description?: string | null
          early_voting_end?: string | null
          early_voting_start?: string | null
          election_date?: string
          id?: string
          jurisdiction?: string
          registration_deadline?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      elections_published: {
        Row: {
          created_at: string
          election_date: string
          election_name: string
          id: string
          is_published: boolean
          sample_ballot_url: string | null
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          election_date: string
          election_name: string
          id?: string
          is_published?: boolean
          sample_ballot_url?: string | null
          state: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          election_date?: string
          election_name?: string
          id?: string
          is_published?: boolean
          sample_ballot_url?: string | null
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      episode_likes: {
        Row: {
          created_at: string
          episode_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          episode_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          episode_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "episode_likes_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      episode_video_access_log: {
        Row: {
          context: Json | null
          created_at: string
          episode_id: string | null
          granted: boolean
          id: string
          reason: string
          user_id: string | null
          video_path: string | null
        }
        ComputedFields: never
        Insert: {
          context?: Json | null
          created_at?: string
          episode_id?: string | null
          granted: boolean
          id?: string
          reason: string
          user_id?: string | null
          video_path?: string | null
        }
        Update: {
          context?: Json | null
          created_at?: string
          episode_id?: string | null
          granted?: boolean
          id?: string
          reason?: string
          user_id?: string | null
          video_path?: string | null
        }
        Relationships: []
      }
      episodes: {
        Row: {
          created_at: string
          date: string | null
          description: string | null
          id: string
          is_free: boolean
          is_published: boolean
          plus_only: boolean
          sort_order: number
          title: string
          topic: string
          topic_emoji: string | null
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string | null
          description?: string | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          plus_only?: boolean
          sort_order?: number
          title: string
          topic: string
          topic_emoji?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          created_at?: string
          date?: string | null
          description?: string | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          plus_only?: boolean
          sort_order?: number
          title?: string
          topic?: string
          topic_emoji?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      health_alerts_sent: {
        Row: {
          alert_date: string
          check_name: string
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          alert_date: string
          check_name: string
          sent_at?: string
        }
        Update: {
          alert_date?: string
          check_name?: string
          sent_at?: string
        }
        Relationships: []
      }
      identity_feedback: {
        Row: {
          chosen_dimension: string
          chosen_persona: string | null
          created_at: string
          id: string
          original_label: string | null
          session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chosen_dimension: string
          chosen_persona?: string | null
          created_at?: string
          id?: string
          original_label?: string | null
          session_id?: string | null
          user_id: string
        }
        Update: {
          chosen_dimension?: string
          chosen_persona?: string | null
          created_at?: string
          id?: string
          original_label?: string | null
          session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      journey_step_history: {
        Row: {
          completed_at: string | null
          id: string
          set_at: string
          step_ref: string | null
          step_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          set_at?: string
          step_ref?: string | null
          step_type: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          set_at?: string
          step_ref?: string | null
          step_type?: string
          user_id?: string
        }
        Relationships: []
      }
      kceb_precincts: {
        Row: {
          geom: unknown
          id: string
          loaded_at: string
          precinct: number
          precinct_key: string
          raw_name: string
          source_url: string
          ward: number
        }
        ComputedFields: never
        Insert: {
          geom: unknown
          id?: string
          loaded_at?: string
          precinct: number
          precinct_key: string
          raw_name: string
          source_url: string
          ward: number
        }
        Update: {
          geom?: unknown
          id?: string
          loaded_at?: string
          precinct?: number
          precinct_key?: string
          raw_name?: string
          source_url?: string
          ward?: number
        }
        Relationships: []
      }
      learn_path_offers: {
        Row: {
          completed_at: string | null
          id: string
          lesson_id: string
          offered_at: string
          slot: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          lesson_id: string
          offered_at?: string
          slot: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          lesson_id?: string
          offered_at?: string
          slot?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learn_path_offers_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_gap_recommendations: {
        Row: {
          created_at: string | null
          created_lesson_id: string | null
          example_questions: Json | null
          id: string
          priority_score: number | null
          question_count: number | null
          status: string | null
          suggested_category: string | null
          suggested_difficulty: string | null
          suggested_title: string
          top_zip_codes: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_lesson_id?: string | null
          example_questions?: Json | null
          id?: string
          priority_score?: number | null
          question_count?: number | null
          status?: string | null
          suggested_category?: string | null
          suggested_difficulty?: string | null
          suggested_title: string
          top_zip_codes?: Json | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_lesson_id?: string | null
          example_questions?: Json | null
          id?: string
          priority_score?: number | null
          question_count?: number | null
          status?: string | null
          suggested_category?: string | null
          suggested_difficulty?: string | null
          suggested_title?: string
          top_zip_codes?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lesson_gap_recommendations_created_lesson_id_fkey"
            columns: ["created_lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_tracks: {
        Row: {
          color: string | null
          description: string | null
          difficulty: string | null
          emoji: string | null
          id: string
          lesson_count: number | null
          name: string
          order_index: number | null
          total_xp: number | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          description?: string | null
          difficulty?: string | null
          emoji?: string | null
          id: string
          lesson_count?: number | null
          name: string
          order_index?: number | null
          total_xp?: number | null
        }
        Update: {
          color?: string | null
          description?: string | null
          difficulty?: string | null
          emoji?: string | null
          id?: string
          lesson_count?: number | null
          name?: string
          order_index?: number | null
          total_xp?: number | null
        }
        Relationships: []
      }
      lessons: {
        Row: {
          action_items: Json | null
          badge_awarded: string | null
          category: string | null
          content: Json | null
          created_at: string | null
          description: string | null
          difficulty: string | null
          dimension_id: string | null
          estimated_minutes: number | null
          id: string
          is_published: boolean | null
          key_takeaways: Json | null
          lesson_number: string | null
          min_stage: string | null
          order_index: number | null
          plus_only: boolean
          prerequisites: Json | null
          quiz_questions: Json | null
          slug: string
          title: string
          total_slides: number | null
          track_emoji: string | null
          track_id: string | null
          track_name: string | null
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          action_items?: Json | null
          badge_awarded?: string | null
          category?: string | null
          content?: Json | null
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          dimension_id?: string | null
          estimated_minutes?: number | null
          id?: string
          is_published?: boolean | null
          key_takeaways?: Json | null
          lesson_number?: string | null
          min_stage?: string | null
          order_index?: number | null
          plus_only?: boolean
          prerequisites?: Json | null
          quiz_questions?: Json | null
          slug: string
          title: string
          total_slides?: number | null
          track_emoji?: string | null
          track_id?: string | null
          track_name?: string | null
          xp_reward?: number | null
        }
        Update: {
          action_items?: Json | null
          badge_awarded?: string | null
          category?: string | null
          content?: Json | null
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          dimension_id?: string | null
          estimated_minutes?: number | null
          id?: string
          is_published?: boolean | null
          key_takeaways?: Json | null
          lesson_number?: string | null
          min_stage?: string | null
          order_index?: number | null
          plus_only?: boolean
          prerequisites?: Json | null
          quiz_questions?: Json | null
          slug?: string
          title?: string
          total_slides?: number | null
          track_emoji?: string | null
          track_id?: string | null
          track_name?: string | null
          xp_reward?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "compass_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_min_stage_fkey"
            columns: ["min_stage"]
            isOneToOne: false
            referencedRelation: "civic_journey_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_prefs: {
        Row: {
          budget_milestones: boolean
          challenges: boolean
          elections: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          budget_milestones?: boolean
          challenges?: boolean
          elections?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          budget_milestones?: boolean
          challenges?: boolean
          elections?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      official_domains: {
        Row: {
          added_at: string
          added_by: string | null
          domain: string
          label: string | null
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          domain: string
          label?: string | null
        }
        Update: {
          added_at?: string
          added_by?: string | null
          domain?: string
          label?: string | null
        }
        Relationships: []
      }
      org_invites: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          email: string
          expires_at: string | null
          id: string
          invited_by: string | null
          org_id: string
          role: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          email: string
          expires_at?: string | null
          id?: string
          invited_by?: string | null
          org_id: string
          role?: string | null
          token: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          email?: string
          expires_at?: string | null
          id?: string
          invited_by?: string | null
          org_id?: string
          role?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_invites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "partner_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      org_members: {
        Row: {
          id: string
          invited_by: string | null
          joined_at: string | null
          org_id: string
          role: string
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          invited_by?: string | null
          joined_at?: string | null
          org_id: string
          role?: string
          status?: string | null
          user_id: string
        }
        Update: {
          id?: string
          invited_by?: string | null
          joined_at?: string | null
          org_id?: string
          role?: string
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "partner_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      org_registrations: {
        Row: {
          created_at: string | null
          event_type: string
          id: string
          org_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_type: string
          id?: string
          org_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_type?: string
          id?: string
          org_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "org_registrations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "partner_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_campaigns: {
        Row: {
          campaign_type: string
          clicked_count: number | null
          created_at: string | null
          created_by: string | null
          delivered_count: number | null
          email_body: string | null
          failed_count: number | null
          id: string
          name: string
          opened_count: number | null
          preview_text: string | null
          push_body: string | null
          push_icon: string | null
          push_title: string | null
          push_url: string | null
          recipient_count: number | null
          scheduled_at: string | null
          sent_at: string | null
          sms_body: string | null
          status: string | null
          subject: string | null
          target_civic_score_max: number | null
          target_civic_score_min: number | null
          target_has_voting_plan: boolean | null
          target_lessons_completed_min: number | null
          target_states: Json | null
          target_tags: Json | null
          target_type: string | null
          target_zip_codes: Json | null
          unsubscribed_count: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_type: string
          clicked_count?: number | null
          created_at?: string | null
          created_by?: string | null
          delivered_count?: number | null
          email_body?: string | null
          failed_count?: number | null
          id?: string
          name: string
          opened_count?: number | null
          preview_text?: string | null
          push_body?: string | null
          push_icon?: string | null
          push_title?: string | null
          push_url?: string | null
          recipient_count?: number | null
          scheduled_at?: string | null
          sent_at?: string | null
          sms_body?: string | null
          status?: string | null
          subject?: string | null
          target_civic_score_max?: number | null
          target_civic_score_min?: number | null
          target_has_voting_plan?: boolean | null
          target_lessons_completed_min?: number | null
          target_states?: Json | null
          target_tags?: Json | null
          target_type?: string | null
          target_zip_codes?: Json | null
          unsubscribed_count?: number | null
          updated_at?: string | null
        }
        Update: {
          campaign_type?: string
          clicked_count?: number | null
          created_at?: string | null
          created_by?: string | null
          delivered_count?: number | null
          email_body?: string | null
          failed_count?: number | null
          id?: string
          name?: string
          opened_count?: number | null
          preview_text?: string | null
          push_body?: string | null
          push_icon?: string | null
          push_title?: string | null
          push_url?: string | null
          recipient_count?: number | null
          scheduled_at?: string | null
          sent_at?: string | null
          sms_body?: string | null
          status?: string | null
          subject?: string | null
          target_civic_score_max?: number | null
          target_civic_score_min?: number | null
          target_has_voting_plan?: boolean | null
          target_lessons_completed_min?: number | null
          target_states?: Json | null
          target_tags?: Json | null
          target_type?: string | null
          target_zip_codes?: Json | null
          unsubscribed_count?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      partner_orgs: {
        Row: {
          category: string | null
          city: string | null
          civic_impact_score: number | null
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          city?: string | null
          civic_impact_score?: number | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          slug: string
        }
        Update: {
          category?: string | null
          city?: string | null
          civic_impact_score?: number | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      persona_history: {
        Row: {
          created_at: string
          id: string
          persona: string
          session_id: string | null
          source: string
          streak: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          persona: string
          session_id?: string | null
          source?: string
          streak?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          persona?: string
          session_id?: string | null
          source?: string
          streak?: string | null
          user_id?: string
        }
        Relationships: []
      }
      platform_settings: {
        Row: {
          key: string
          updated_at: string | null
          value: Json | null
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string | null
          value?: Json | null
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: Json | null
        }
        Relationships: []
      }
      plus_access_requests: {
        Row: {
          created_at: string
          id: string
          note: string | null
          reason: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          reason: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          reason?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      poll_ride_waitlist: {
        Row: {
          created_at: string | null
          id: string
          name_initial: string | null
          phone: string | null
          reason: string | null
          requested_date: string | null
          state_code: string | null
          texted_at: string | null
          texted_count: number
          time_window: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name_initial?: string | null
          phone?: string | null
          reason?: string | null
          requested_date?: string | null
          state_code?: string | null
          texted_at?: string | null
          texted_count?: number
          time_window?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          name_initial?: string | null
          phone?: string | null
          reason?: string | null
          requested_date?: string | null
          state_code?: string | null
          texted_at?: string | null
          texted_count?: number
          time_window?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          address_line1: string | null
          address_line2: string | null
          ask_uwazi_question_count: number
          ask_uwazi_window_start: string | null
          avatar_url: string | null
          ballot_county: string | null
          city: string | null
          city_council_district: string | null
          civic_knowledge_level: string | null
          contact_score: number | null
          contact_tags: Json | null
          county_name: string | null
          created_at: string
          crm_notes: string | null
          display_name: string | null
          district: string | null
          districts_resolved_at: string | null
          election_authority_key: string | null
          email_opt_in: boolean | null
          full_address: string | null
          home_welcome_seen: boolean
          id: string
          is_admin: boolean | null
          is_suspended: boolean | null
          last_active: string | null
          last_contacted_at: string | null
          lat: number | null
          lng: number | null
          location: string | null
          mo_house_district: string | null
          mo_senate_district: string | null
          my_city_enabled: boolean
          notify_civic_alerts: boolean
          notify_elections: boolean
          notify_new_lessons: boolean
          notify_streak_reminders: boolean
          onboarding_complete: boolean
          org_role: string | null
          party_preference: string | null
          phone_number: string | null
          phone_verified: boolean | null
          plan: string
          precinct_id: string | null
          precinct_source: string | null
          push_opt_in: boolean | null
          push_token: string | null
          referred_by_org: string | null
          registration_checked_at: string | null
          registration_verified_at: string | null
          school_district: string | null
          sms_opt_in: boolean | null
          state_code: string | null
          street_address: string | null
          updated_at: string
          us_congressional_district: string | null
          user_id: string
          voter_address_city: string | null
          voter_address_state: string | null
          voter_address_street: string | null
          voter_address_zip: string | null
          voter_elections_cached_at: string | null
          voter_elections_data: Json | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          address_line1?: string | null
          address_line2?: string | null
          ask_uwazi_question_count?: number
          ask_uwazi_window_start?: string | null
          avatar_url?: string | null
          ballot_county?: string | null
          city?: string | null
          city_council_district?: string | null
          civic_knowledge_level?: string | null
          contact_score?: number | null
          contact_tags?: Json | null
          county_name?: string | null
          created_at?: string
          crm_notes?: string | null
          display_name?: string | null
          district?: string | null
          districts_resolved_at?: string | null
          election_authority_key?: string | null
          email_opt_in?: boolean | null
          full_address?: string | null
          home_welcome_seen?: boolean
          id?: string
          is_admin?: boolean | null
          is_suspended?: boolean | null
          last_active?: string | null
          last_contacted_at?: string | null
          lat?: number | null
          lng?: number | null
          location?: string | null
          mo_house_district?: string | null
          mo_senate_district?: string | null
          my_city_enabled?: boolean
          notify_civic_alerts?: boolean
          notify_elections?: boolean
          notify_new_lessons?: boolean
          notify_streak_reminders?: boolean
          onboarding_complete?: boolean
          org_role?: string | null
          party_preference?: string | null
          phone_number?: string | null
          phone_verified?: boolean | null
          plan?: string
          precinct_id?: string | null
          precinct_source?: string | null
          push_opt_in?: boolean | null
          push_token?: string | null
          referred_by_org?: string | null
          registration_checked_at?: string | null
          registration_verified_at?: string | null
          school_district?: string | null
          sms_opt_in?: boolean | null
          state_code?: string | null
          street_address?: string | null
          updated_at?: string
          us_congressional_district?: string | null
          user_id: string
          voter_address_city?: string | null
          voter_address_state?: string | null
          voter_address_street?: string | null
          voter_address_zip?: string | null
          voter_elections_cached_at?: string | null
          voter_elections_data?: Json | null
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          address_line1?: string | null
          address_line2?: string | null
          ask_uwazi_question_count?: number
          ask_uwazi_window_start?: string | null
          avatar_url?: string | null
          ballot_county?: string | null
          city?: string | null
          city_council_district?: string | null
          civic_knowledge_level?: string | null
          contact_score?: number | null
          contact_tags?: Json | null
          county_name?: string | null
          created_at?: string
          crm_notes?: string | null
          display_name?: string | null
          district?: string | null
          districts_resolved_at?: string | null
          election_authority_key?: string | null
          email_opt_in?: boolean | null
          full_address?: string | null
          home_welcome_seen?: boolean
          id?: string
          is_admin?: boolean | null
          is_suspended?: boolean | null
          last_active?: string | null
          last_contacted_at?: string | null
          lat?: number | null
          lng?: number | null
          location?: string | null
          mo_house_district?: string | null
          mo_senate_district?: string | null
          my_city_enabled?: boolean
          notify_civic_alerts?: boolean
          notify_elections?: boolean
          notify_new_lessons?: boolean
          notify_streak_reminders?: boolean
          onboarding_complete?: boolean
          org_role?: string | null
          party_preference?: string | null
          phone_number?: string | null
          phone_verified?: boolean | null
          plan?: string
          precinct_id?: string | null
          precinct_source?: string | null
          push_opt_in?: boolean | null
          push_token?: string | null
          referred_by_org?: string | null
          registration_checked_at?: string | null
          registration_verified_at?: string | null
          school_district?: string | null
          sms_opt_in?: boolean | null
          state_code?: string | null
          street_address?: string | null
          updated_at?: string
          us_congressional_district?: string | null
          user_id?: string
          voter_address_city?: string | null
          voter_address_state?: string | null
          voter_address_street?: string | null
          voter_address_zip?: string | null
          voter_elections_cached_at?: string | null
          voter_elections_data?: Json | null
          zip_code?: string | null
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          campaign: string
          code: string
          created_at: string
          grant_months: number
          redeem_by: string
          redeemed_at: string | null
          redeemed_by: string | null
          serial: number | null
        }
        ComputedFields: never
        Insert: {
          campaign: string
          code: string
          created_at?: string
          grant_months?: number
          redeem_by: string
          redeemed_at?: string | null
          redeemed_by?: string | null
          serial?: number | null
        }
        Update: {
          campaign?: string
          code?: string
          created_at?: string
          grant_months?: number
          redeem_by?: string
          redeemed_at?: string | null
          redeemed_by?: string | null
          serial?: number | null
        }
        Relationships: []
      }
      promo_redemptions: {
        Row: {
          campaign: string
          code: string
          granted_until: string
          id: string
          redeemed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign: string
          code: string
          granted_until: string
          id?: string
          redeemed_at?: string
          user_id: string
        }
        Update: {
          campaign?: string
          code?: string
          granted_until?: string
          id?: string
          redeemed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_redemptions_code_fkey"
            columns: ["code"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["code"]
          },
        ]
      }
      public_rate_hits: {
        Row: {
          bucket: string
          created_at: string
          id: number
          key_hash: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          id?: never
          key_hash: string
        }
        Update: {
          bucket?: string
          created_at?: string
          id?: never
          key_hash?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          browser: string | null
          created_at: string | null
          endpoint: string
          id: string
          last_used_at: string | null
          p256dh: string
          platform: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          browser?: string | null
          created_at?: string | null
          endpoint: string
          id?: string
          last_used_at?: string | null
          p256dh: string
          platform?: string | null
          user_id: string
        }
        Update: {
          auth_key?: string
          browser?: string | null
          created_at?: string | null
          endpoint?: string
          id?: string
          last_used_at?: string | null
          p256dh?: string
          platform?: string | null
          user_id?: string
        }
        Relationships: []
      }
      question_topic_trends: {
        Row: {
          avg_complexity: string | null
          has_lesson: boolean | null
          id: string
          lesson_gap_score: number | null
          month_year: string | null
          question_count: number | null
          sub_topic: string | null
          top_zip_codes: Json | null
          topic_category: string
          unique_user_count: number | null
          updated_at: string | null
          week_number: number | null
        }
        ComputedFields: never
        Insert: {
          avg_complexity?: string | null
          has_lesson?: boolean | null
          id?: string
          lesson_gap_score?: number | null
          month_year?: string | null
          question_count?: number | null
          sub_topic?: string | null
          top_zip_codes?: Json | null
          topic_category: string
          unique_user_count?: number | null
          updated_at?: string | null
          week_number?: number | null
        }
        Update: {
          avg_complexity?: string | null
          has_lesson?: boolean | null
          id?: string
          lesson_gap_score?: number | null
          month_year?: string | null
          question_count?: number | null
          sub_topic?: string | null
          top_zip_codes?: Json | null
          topic_category?: string
          unique_user_count?: number | null
          updated_at?: string | null
          week_number?: number | null
        }
        Relationships: []
      }
      race_candidates: {
        Row: {
          ballotpedia_url: string | null
          bio: string | null
          created_at: string
          id: string
          is_incumbent: boolean
          last_election_pct: number | null
          name: string
          party: string
          photo_url: string | null
          positions: Json | null
          prior_office: string | null
          race_id: string
          status: string
          updated_at: string
          vote_pct: number | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          ballotpedia_url?: string | null
          bio?: string | null
          created_at?: string
          id?: string
          is_incumbent?: boolean
          last_election_pct?: number | null
          name: string
          party: string
          photo_url?: string | null
          positions?: Json | null
          prior_office?: string | null
          race_id: string
          status?: string
          updated_at?: string
          vote_pct?: number | null
          website_url?: string | null
        }
        Update: {
          ballotpedia_url?: string | null
          bio?: string | null
          created_at?: string
          id?: string
          is_incumbent?: boolean
          last_election_pct?: number | null
          name?: string
          party?: string
          photo_url?: string | null
          positions?: Json | null
          prior_office?: string | null
          race_id?: string
          status?: string
          updated_at?: string
          vote_pct?: number | null
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "race_candidates_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "election_races"
            referencedColumns: ["id"]
          },
        ]
      }
      raia_scores: {
        Row: {
          ballot_comprehension_score: number | null
          calculated_at: string | null
          data_sources: Json | null
          health_correlation_score: number | null
          id: string
          policy_awareness_score: number | null
          score: number | null
          trust_score: number | null
          voter_turnout_score: number | null
          zip_code: string
        }
        ComputedFields: never
        Insert: {
          ballot_comprehension_score?: number | null
          calculated_at?: string | null
          data_sources?: Json | null
          health_correlation_score?: number | null
          id?: string
          policy_awareness_score?: number | null
          score?: number | null
          trust_score?: number | null
          voter_turnout_score?: number | null
          zip_code: string
        }
        Update: {
          ballot_comprehension_score?: number | null
          calculated_at?: string | null
          data_sources?: Json | null
          health_correlation_score?: number | null
          id?: string
          policy_awareness_score?: number | null
          score?: number | null
          trust_score?: number | null
          voter_turnout_score?: number | null
          zip_code?: string
        }
        Relationships: []
      }
      redemption_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string
          expires_at: string | null
          grant_days: number | null
          grant_until: string | null
          label: string
          max_redemptions: number | null
          redeemed_count: number
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          expires_at?: string | null
          grant_days?: number | null
          grant_until?: string | null
          label: string
          max_redemptions?: number | null
          redeemed_count?: number
          starts_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          expires_at?: string | null
          grant_days?: number | null
          grant_until?: string | null
          label?: string
          max_redemptions?: number | null
          redeemed_count?: number
          starts_at?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          content_id: string
          content_type: string
          created_at: string
          id: string
          reason: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          content_type: string
          created_at?: string
          id?: string
          reason: string
          status?: string
          user_id: string
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string
          id?: string
          reason?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      research_survey_responses: {
        Row: {
          answers: NonNullable<Json>
          id: string
          submitted_at: string
          survey_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          id?: string
          submitted_at?: string
          survey_id: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          id?: string
          submitted_at?: string
          survey_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "research_survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "survey_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      ride_admin_log: {
        Row: {
          action: string
          actor: string
          created_at: string
          id: string
          note: string | null
          target_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          created_at?: string
          id?: string
          note?: string | null
          target_id?: string | null
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          id?: string
          note?: string | null
          target_id?: string | null
        }
        Relationships: []
      }
      ride_events: {
        Row: {
          actor: string | null
          created_at: string
          event_type: string
          from_status: string | null
          id: string
          note: string | null
          request_id: string
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          created_at?: string
          event_type: string
          from_status?: string | null
          id?: string
          note?: string | null
          request_id: string
          to_status?: string | null
        }
        Update: {
          actor?: string | null
          created_at?: string
          event_type?: string
          from_status?: string | null
          id?: string
          note?: string | null
          request_id?: string
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ride_events_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "ride_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      ride_rate_limits: {
        Row: {
          created_at: string
          id: string
          ip_hash: string | null
          phone_hash: string | null
          rider_email_hash: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_hash?: string | null
          phone_hash?: string | null
          rider_email_hash?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_hash?: string | null
          phone_hash?: string | null
          rider_email_hash?: string | null
        }
        Relationships: []
      }
      ride_requests: {
        Row: {
          autocab_booking_id: string | null
          autocab_operation_id: string | null
          autocab_status: string | null
          booked_at: string | null
          card_token: string
          completed_at: string | null
          created_at: string
          destination_site_id: string | null
          driver_name: string | null
          driver_on_way_sms_claimed_at: string | null
          email: string | null
          first_name_last_initial: string
          id: string
          needs: string[]
          needs_destination: boolean
          phone: string
          picked_up_at: string | null
          pickup_address: string
          pickup_time: string
          provider: string
          quiz_finished_at: string | null
          quiz_score: number | null
          reminder_sent_at: string | null
          ride_code: string
          ride_day: string
          ride_rating: number | null
          rights_card_sms_claimed_at: string | null
          round_trip: boolean
          source: string
          status: string
          texts_ok: boolean
          trip_stage: number
          zip: string
          ztrip_confirmation: string | null
          ztrip_dispatch_fingerprint: string | null
        }
        ComputedFields: "ztrip_dispatch_fingerprint"
        Insert: {
          autocab_booking_id?: string | null
          autocab_operation_id?: string | null
          autocab_status?: string | null
          booked_at?: string | null
          card_token?: string
          completed_at?: string | null
          created_at?: string
          destination_site_id?: string | null
          driver_name?: string | null
          driver_on_way_sms_claimed_at?: string | null
          email?: string | null
          first_name_last_initial: string
          id?: string
          needs?: string[]
          needs_destination?: boolean
          phone: string
          picked_up_at?: string | null
          pickup_address: string
          pickup_time: string
          provider?: string
          quiz_finished_at?: string | null
          quiz_score?: number | null
          reminder_sent_at?: string | null
          ride_code?: string
          ride_day: string
          ride_rating?: number | null
          rights_card_sms_claimed_at?: string | null
          round_trip?: boolean
          source?: string
          status?: string
          texts_ok?: boolean
          trip_stage?: number
          zip: string
          ztrip_confirmation?: string | null
        }
        Update: {
          autocab_booking_id?: string | null
          autocab_operation_id?: string | null
          autocab_status?: string | null
          booked_at?: string | null
          card_token?: string
          completed_at?: string | null
          created_at?: string
          destination_site_id?: string | null
          driver_name?: string | null
          driver_on_way_sms_claimed_at?: string | null
          email?: string | null
          first_name_last_initial?: string
          id?: string
          needs?: string[]
          needs_destination?: boolean
          phone?: string
          picked_up_at?: string | null
          pickup_address?: string
          pickup_time?: string
          provider?: string
          quiz_finished_at?: string | null
          quiz_score?: number | null
          reminder_sent_at?: string | null
          ride_code?: string
          ride_day?: string
          ride_rating?: number | null
          rights_card_sms_claimed_at?: string | null
          round_trip?: boolean
          source?: string
          status?: string
          texts_ok?: boolean
          trip_stage?: number
          zip?: string
          ztrip_confirmation?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ride_requests_destination_site_id_fkey"
            columns: ["destination_site_id"]
            isOneToOne: false
            referencedRelation: "voter_guide_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      ride_service_days: {
        Row: {
          block_end: string
          block_start: string
          cost_cents: number
          created_at: string
          note: string | null
          service_date: string
          wave_times: string[]
        }
        ComputedFields: never
        Insert: {
          block_end: string
          block_start: string
          cost_cents?: number
          created_at?: string
          note?: string | null
          service_date: string
          wave_times?: string[]
        }
        Update: {
          block_end?: string
          block_start?: string
          cost_cents?: number
          created_at?: string
          note?: string | null
          service_date?: string
          wave_times?: string[]
        }
        Relationships: []
      }
      ride_settings: {
        Row: {
          autocab_base_capability_id: number | null
          autocab_base_url: string
          autocab_capability_map: NonNullable<Json>
          autocab_company_id: number
          autocab_customer_id: number | null
          autocab_driver_id: number | null
          autocab_expected_account_code: string
          autocab_live: boolean
          autocab_verified_accounts: NonNullable<Json>
          autocab_verified_at: string | null
          budget_cents: number
          default_lead_minutes: number
          driver_rate: number
          early_end: string
          early_start: string
          election_day: string
          funded_cap: number
          id: boolean
          notify_emails: string[]
          notify_include_contact: boolean
          notify_new_requests: boolean
          notify_waitlist: boolean
          pause_message: string
          requests_paused: boolean
          ride_line_phone: string | null
          same_day_dates: string[]
          same_day_lead_minutes: number
          seats_per_slot: number
          show_driver_to_riders: boolean
          sms_live: boolean
          updated_at: string
          ztrip_dispatch_email: string
          ztrip_dispatch_enabled: boolean
          ztrip_email_on_changes: boolean
          ztrip_email_ride_home: boolean
          ztrip_text_phone: string
        }
        ComputedFields: never
        Insert: {
          autocab_base_capability_id?: number | null
          autocab_base_url?: string
          autocab_capability_map?: NonNullable<Json>
          autocab_company_id?: number
          autocab_customer_id?: number | null
          autocab_driver_id?: number | null
          autocab_expected_account_code?: string
          autocab_live?: boolean
          autocab_verified_accounts?: NonNullable<Json>
          autocab_verified_at?: string | null
          budget_cents?: number
          default_lead_minutes?: number
          driver_rate?: number
          early_end?: string
          early_start?: string
          election_day?: string
          funded_cap?: number
          id?: boolean
          notify_emails?: string[]
          notify_include_contact?: boolean
          notify_new_requests?: boolean
          notify_waitlist?: boolean
          pause_message?: string
          requests_paused?: boolean
          ride_line_phone?: string | null
          same_day_dates?: string[]
          same_day_lead_minutes?: number
          seats_per_slot?: number
          show_driver_to_riders?: boolean
          sms_live?: boolean
          updated_at?: string
          ztrip_dispatch_email?: string
          ztrip_dispatch_enabled?: boolean
          ztrip_email_on_changes?: boolean
          ztrip_email_ride_home?: boolean
          ztrip_text_phone?: string
        }
        Update: {
          autocab_base_capability_id?: number | null
          autocab_base_url?: string
          autocab_capability_map?: NonNullable<Json>
          autocab_company_id?: number
          autocab_customer_id?: number | null
          autocab_driver_id?: number | null
          autocab_expected_account_code?: string
          autocab_live?: boolean
          autocab_verified_accounts?: NonNullable<Json>
          autocab_verified_at?: string | null
          budget_cents?: number
          default_lead_minutes?: number
          driver_rate?: number
          early_end?: string
          early_start?: string
          election_day?: string
          funded_cap?: number
          id?: boolean
          notify_emails?: string[]
          notify_include_contact?: boolean
          notify_new_requests?: boolean
          notify_waitlist?: boolean
          pause_message?: string
          requests_paused?: boolean
          ride_line_phone?: string | null
          same_day_dates?: string[]
          same_day_lead_minutes?: number
          seats_per_slot?: number
          show_driver_to_riders?: boolean
          sms_live?: boolean
          updated_at?: string
          ztrip_dispatch_email?: string
          ztrip_dispatch_enabled?: boolean
          ztrip_email_on_changes?: boolean
          ztrip_email_ride_home?: boolean
          ztrip_text_phone?: string
        }
        Relationships: []
      }
      ride_site_geo: {
        Row: {
          created_at: string
          geocoder: string
          lat: number
          lon: number
          match_quality: string
          site_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          geocoder?: string
          lat: number
          lon: number
          match_quality?: string
          site_id: string
        }
        Update: {
          created_at?: string
          geocoder?: string
          lat?: number
          lon?: number
          match_quality?: string
          site_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ride_site_geo_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: true
            referencedRelation: "voter_guide_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      ride_site_hours: {
        Row: {
          close_time: string
          created_at: string
          id: string
          open_date: string
          open_time: string
          site_id: string
        }
        ComputedFields: never
        Insert: {
          close_time: string
          created_at?: string
          id?: string
          open_date: string
          open_time: string
          site_id: string
        }
        Update: {
          close_time?: string
          created_at?: string
          id?: string
          open_date?: string
          open_time?: string
          site_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ride_site_hours_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "voter_guide_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      ride_sms_optouts: {
        Row: {
          created_at: string
          phone_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          phone_hash: string
        }
        Update: {
          created_at?: string
          phone_hash?: string
        }
        Relationships: []
      }
      ride_turnaways: {
        Row: {
          created_at: string
          id: string
          pickup_time: string
          ride_day: string
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          pickup_time: string
          ride_day: string
          source?: string
        }
        Update: {
          created_at?: string
          id?: string
          pickup_time?: string
          ride_day?: string
          source?: string
        }
        Relationships: []
      }
      ride_waitlist_calls: {
        Row: {
          actor: string
          created_at: string
          id: string
          waitlist_id: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          created_at?: string
          id?: string
          waitlist_id: string
        }
        Update: {
          actor?: string
          created_at?: string
          id?: string
          waitlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ride_waitlist_calls_waitlist_id_fkey"
            columns: ["waitlist_id"]
            isOneToOne: false
            referencedRelation: "poll_ride_waitlist"
            referencedColumns: ["id"]
          },
        ]
      }
      rights_cards: {
        Row: {
          active: boolean
          ask_uwazi_prompt: string | null
          blurb: string
          card_key: string
          color_token: string
          detail: string
          id: string
          sort_order: number
          source: string
          span: number
          state_code: string | null
          tag: string
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          ask_uwazi_prompt?: string | null
          blurb: string
          card_key: string
          color_token: string
          detail: string
          id?: string
          sort_order?: number
          source: string
          span?: number
          state_code?: string | null
          tag: string
          title: string
        }
        Update: {
          active?: boolean
          ask_uwazi_prompt?: string | null
          blurb?: string
          card_key?: string
          color_token?: string
          detail?: string
          id?: string
          sort_order?: number
          source?: string
          span?: number
          state_code?: string | null
          tag?: string
          title?: string
        }
        Relationships: []
      }
      rights_questions: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          correct_index: number
          created_at: string
          explanation: string
          id: string
          options: string[]
          question: string
          sort: number
          state: string
          takeaway: string
          title: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          correct_index: number
          created_at?: string
          explanation: string
          id?: string
          options: string[]
          question: string
          sort: number
          state: string
          takeaway: string
          title: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          correct_index?: number
          created_at?: string
          explanation?: string
          id?: string
          options?: string[]
          question?: string
          sort?: number
          state?: string
          takeaway?: string
          title?: string
        }
        Relationships: []
      }
      saved_articles: {
        Row: {
          article_image: string | null
          article_source: string | null
          article_title: string | null
          article_url: string
          id: string
          saved_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_image?: string | null
          article_source?: string | null
          article_title?: string | null
          article_url: string
          id?: string
          saved_at?: string | null
          user_id: string
        }
        Update: {
          article_image?: string | null
          article_source?: string | null
          article_title?: string | null
          article_url?: string
          id?: string
          saved_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      saved_items: {
        Row: {
          created_at: string
          id: string
          item_id: string
          item_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          item_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          item_type?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_legislation: {
        Row: {
          bill_id: string
          bill_title: string | null
          bill_url: string | null
          id: string
          jurisdiction: string | null
          saved_at: string | null
          user_id: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          bill_id: string
          bill_title?: string | null
          bill_url?: string | null
          id?: string
          jurisdiction?: string | null
          saved_at?: string | null
          user_id: string
          zip_code?: string | null
        }
        Update: {
          bill_id?: string
          bill_title?: string | null
          bill_url?: string | null
          id?: string
          jurisdiction?: string | null
          saved_at?: string | null
          user_id?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      security_incidents: {
        Row: {
          created_at: string
          description: string | null
          detected_at: string
          id: string
          resolved_at: string | null
          severity: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          detected_at?: string
          id?: string
          resolved_at?: string | null
          severity?: string
          status?: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          detected_at?: string
          id?: string
          resolved_at?: string | null
          severity?: string
          status?: string
          title?: string
        }
        Relationships: []
      }
      security_tasks: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          notes: string | null
          owner: string | null
          phase: string
          sort_order: number | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          owner?: string | null
          phase: string
          sort_order?: number | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          owner?: string | null
          phase?: string
          sort_order?: number | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      state_election_links: {
        Row: {
          check_url: string | null
          notes: string | null
          phone: string | null
          phone_source_url: string | null
          phone_verified: boolean
          sample_ballot_url: string | null
          state_code: string
          state_name: string
          updated_at: string
          updated_by: string | null
          url_check: NonNullable<Json>
          verified_at: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          check_url?: string | null
          notes?: string | null
          phone?: string | null
          phone_source_url?: string | null
          phone_verified?: boolean
          sample_ballot_url?: string | null
          state_code: string
          state_name: string
          updated_at?: string
          updated_by?: string | null
          url_check?: NonNullable<Json>
          verified_at?: string | null
          website_url?: string | null
        }
        Update: {
          check_url?: string | null
          notes?: string | null
          phone?: string | null
          phone_source_url?: string | null
          phone_verified?: boolean
          sample_ballot_url?: string | null
          state_code?: string
          state_name?: string
          updated_at?: string
          updated_by?: string | null
          url_check?: NonNullable<Json>
          verified_at?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      streaks: {
        Row: {
          current_streak: number | null
          id: string
          last_active_date: string | null
          longest_streak: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          current_streak?: number | null
          id?: string
          last_active_date?: string | null
          longest_streak?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          current_streak?: number | null
          id?: string
          last_active_date?: string | null
          longest_streak?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      student_verification: {
        Row: {
          created_at: string
          id: string
          id_hash: string | null
          method: string
          school_email: string | null
          school_name: string | null
          status: string
          token_expires_at: string | null
          token_hash: string | null
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          id_hash?: string | null
          method: string
          school_email?: string | null
          school_name?: string | null
          status?: string
          token_expires_at?: string | null
          token_hash?: string | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          id_hash?: string | null
          method?: string
          school_email?: string | null
          school_name?: string | null
          status?: string
          token_expires_at?: string | null
          token_hash?: string | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      survey_definitions: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          delivery_channel: string
          ends_at: string | null
          id: string
          intro: string | null
          questions: NonNullable<Json>
          starts_at: string | null
          target_dimension_filter: Json | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          delivery_channel?: string
          ends_at?: string | null
          id?: string
          intro?: string | null
          questions?: NonNullable<Json>
          starts_at?: string | null
          target_dimension_filter?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          delivery_channel?: string
          ends_at?: string | null
          id?: string
          intro?: string | null
          questions?: NonNullable<Json>
          starts_at?: string | null
          target_dimension_filter?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      survey_dispatch: {
        Row: {
          channel: string
          delivered_at: string | null
          id: string
          responded_at: string | null
          response_id: string | null
          sent_at: string
          survey_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          delivered_at?: string | null
          id?: string
          responded_at?: string | null
          response_id?: string | null
          sent_at?: string
          survey_id: string
          user_id: string
        }
        Update: {
          channel?: string
          delivered_at?: string | null
          id?: string
          responded_at?: string | null
          response_id?: string | null
          sent_at?: string
          survey_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_dispatch_response_fk"
            columns: ["response_id"]
            isOneToOne: false
            referencedRelation: "research_survey_responses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "survey_dispatch_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "survey_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string | null
          id: string
          is_anonymous: boolean | null
          state_code: string | null
          survey_id: string | null
          user_id: string | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          completed_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          state_code?: string | null
          survey_id?: string | null
          user_id?: string | null
          zip_code?: string | null
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          state_code?: string | null
          survey_id?: string | null
          user_id?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      surveys: {
        Row: {
          completion_rate: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          ends_at: string | null
          id: string
          questions: Json | null
          response_count: number | null
          send_via_email: boolean | null
          send_via_push: boolean | null
          sent_count: number | null
          show_in_app: boolean | null
          starts_at: string | null
          status: string | null
          target_states: Json | null
          target_tags: Json | null
          target_type: string | null
          target_zip_codes: Json | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          completion_rate?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          questions?: Json | null
          response_count?: number | null
          send_via_email?: boolean | null
          send_via_push?: boolean | null
          sent_count?: number | null
          show_in_app?: boolean | null
          starts_at?: string | null
          status?: string | null
          target_states?: Json | null
          target_tags?: Json | null
          target_type?: string | null
          target_zip_codes?: Json | null
          title: string
          updated_at?: string | null
        }
        Update: {
          completion_rate?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          questions?: Json | null
          response_count?: number | null
          send_via_email?: boolean | null
          send_via_push?: boolean | null
          sent_count?: number | null
          show_in_app?: boolean | null
          starts_at?: string | null
          status?: string | null
          target_states?: Json | null
          target_tags?: Json | null
          target_type?: string | null
          target_zip_codes?: Json | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      system_health: {
        Row: {
          checked_at: string
          details: NonNullable<Json>
          id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          details?: NonNullable<Json>
          id?: string
          status: string
        }
        Update: {
          checked_at?: string
          details?: NonNullable<Json>
          id?: string
          status?: string
        }
        Relationships: []
      }
      system_job_token: {
        Row: {
          id: boolean
          token: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          token?: string
        }
        Update: {
          id?: boolean
          token?: string
        }
        Relationships: []
      }
      user_badges: {
        Row: {
          badge_id: string | null
          earned_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id?: string | null
          earned_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          badge_id?: string | null
          earned_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ballot_selections: {
        Row: {
          candidate_id: string | null
          contest_id: string
          created_at: string
          id: string
          measure_vote: string | null
          party_snapshot: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          candidate_id?: string | null
          contest_id: string
          created_at?: string
          id?: string
          measure_vote?: string | null
          party_snapshot?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          candidate_id?: string | null
          contest_id?: string
          created_at?: string
          id?: string
          measure_vote?: string | null
          party_snapshot?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ballot_selections_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "ballot_candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_ballot_selections_contest_id_fkey"
            columns: ["contest_id"]
            isOneToOne: false
            referencedRelation: "ballot_contests"
            referencedColumns: ["id"]
          },
        ]
      }
      user_civic_persona: {
        Row: {
          consent_scope: NonNullable<Json>
          dimension_scores: NonNullable<Json>
          id: string
          last_updated: string
          persona_labels: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_scope?: NonNullable<Json>
          dimension_scores?: NonNullable<Json>
          id?: string
          last_updated?: string
          persona_labels?: NonNullable<Json>
          user_id: string
        }
        Update: {
          consent_scope?: NonNullable<Json>
          dimension_scores?: NonNullable<Json>
          id?: string
          last_updated?: string
          persona_labels?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      user_civic_stats: {
        Row: {
          bills_tracked_count: number
          civic_xp: number
          current_streak: number
          last_action_at: string | null
          longest_streak: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bills_tracked_count?: number
          civic_xp?: number
          current_streak?: number
          last_action_at?: string | null
          longest_streak?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          bills_tracked_count?: number
          civic_xp?: number
          current_streak?: number
          last_action_at?: string | null
          longest_streak?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_districts: {
        Row: {
          created_at: string
          precision: string
          resolved: NonNullable<Json>
          resolved_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          precision?: string
          resolved?: NonNullable<Json>
          resolved_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          precision?: string
          resolved?: NonNullable<Json>
          resolved_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_journey_next_step: {
        Row: {
          completed_at: string | null
          set_at: string
          step_ref: string | null
          step_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          set_at?: string
          step_ref?: string | null
          step_type: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          set_at?: string
          step_ref?: string | null
          step_type?: string
          user_id?: string
        }
        Relationships: []
      }
      user_lesson_progress: {
        Row: {
          completed_at: string | null
          current_slide: number | null
          id: string
          last_slide_seen: number | null
          lesson_id: string | null
          quiz_attempts: number | null
          quiz_score: number | null
          score: number | null
          status: string | null
          time_spent_seconds: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          current_slide?: number | null
          id?: string
          last_slide_seen?: number | null
          lesson_id?: string | null
          quiz_attempts?: number | null
          quiz_score?: number | null
          score?: number | null
          status?: string | null
          time_spent_seconds?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          current_slide?: number | null
          id?: string
          last_slide_seen?: number | null
          lesson_id?: string | null
          quiz_attempts?: number | null
          quiz_score?: number | null
          score?: number | null
          status?: string | null
          time_spent_seconds?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          body: string | null
          created_at: string
          dedupe_key: string
          id: string
          kind: string
          link: string | null
          notify_day: string
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          dedupe_key: string
          id?: string
          kind: string
          link?: string | null
          notify_day: string
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          dedupe_key?: string
          id?: string
          kind?: string
          link?: string | null
          notify_day?: string
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      user_points_ledger: {
        Row: {
          created_at: string
          event_type: string
          id: string
          note: string | null
          points: number
          source_id: string | null
          user_id: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          note?: string | null
          points: number
          source_id?: string | null
          user_id: string
          verified?: boolean
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          note?: string | null
          points?: number
          source_id?: string | null
          user_id?: string
          verified?: boolean
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          accessibility_settings: Json | null
          autoplay_on_cellular: boolean
          content_depth: string | null
          created_at: string
          id: string
          issue_interests: string[] | null
          news_categories: string[] | null
          notification_settings: Json | null
          preferred_language: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accessibility_settings?: Json | null
          autoplay_on_cellular?: boolean
          content_depth?: string | null
          created_at?: string
          id?: string
          issue_interests?: string[] | null
          news_categories?: string[] | null
          notification_settings?: Json | null
          preferred_language?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          accessibility_settings?: Json | null
          autoplay_on_cellular?: boolean
          content_depth?: string | null
          created_at?: string
          id?: string
          issue_interests?: string[] | null
          news_categories?: string[] | null
          notification_settings?: Json | null
          preferred_language?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      uwazi_question_log: {
        Row: {
          complexity_level: string | null
          created_at: string | null
          follow_up_count: number | null
          has_matching_lesson: boolean | null
          id: string
          intent_type: string | null
          is_local_question: boolean | null
          lesson_gap_priority: string | null
          month_year: string | null
          question_length: number | null
          question_text: string
          required_web_search: boolean | null
          response_helpful: boolean | null
          session_id: string | null
          state_code: string | null
          sub_topic: string | null
          suggested_lesson_title: string | null
          topic_category: string | null
          user_id: string | null
          was_rate_limited: boolean
          week_number: number | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          complexity_level?: string | null
          created_at?: string | null
          follow_up_count?: number | null
          has_matching_lesson?: boolean | null
          id?: string
          intent_type?: string | null
          is_local_question?: boolean | null
          lesson_gap_priority?: string | null
          month_year?: string | null
          question_length?: number | null
          question_text: string
          required_web_search?: boolean | null
          response_helpful?: boolean | null
          session_id?: string | null
          state_code?: string | null
          sub_topic?: string | null
          suggested_lesson_title?: string | null
          topic_category?: string | null
          user_id?: string | null
          was_rate_limited?: boolean
          week_number?: number | null
          zip_code?: string | null
        }
        Update: {
          complexity_level?: string | null
          created_at?: string | null
          follow_up_count?: number | null
          has_matching_lesson?: boolean | null
          id?: string
          intent_type?: string | null
          is_local_question?: boolean | null
          lesson_gap_priority?: string | null
          month_year?: string | null
          question_length?: number | null
          question_text?: string
          required_web_search?: boolean | null
          response_helpful?: boolean | null
          session_id?: string | null
          state_code?: string | null
          sub_topic?: string | null
          suggested_lesson_title?: string | null
          topic_category?: string | null
          user_id?: string | null
          was_rate_limited?: boolean
          week_number?: number | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "uwazi_question_log_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ask_uwazi_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      video_assets: {
        Row: {
          created_at: string
          key: string
          poster_url: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          poster_url: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          key?: string
          poster_url?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      videos: {
        Row: {
          active: boolean
          created_at: string
          description: string
          dimension_slug: string | null
          id: string
          length_seconds: number
          placement: string
          poster_url: string
          sort_order: number
          tag: string
          title: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string
          dimension_slug?: string | null
          id?: string
          length_seconds: number
          placement?: string
          poster_url: string
          sort_order?: number
          tag: string
          title: string
          updated_at?: string
          url: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string
          dimension_slug?: string | null
          id?: string
          length_seconds?: number
          placement?: string
          poster_url?: string
          sort_order?: number
          tag?: string
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "videos_dimension_slug_fk"
            columns: ["dimension_slug"]
            isOneToOne: false
            referencedRelation: "compass_dimensions"
            referencedColumns: ["slug"]
          },
        ]
      }
      voter_checklist_progress: {
        Row: {
          completed_at: string | null
          election_date: string
          item_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          election_date: string
          item_key: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          election_date?: string
          item_key?: string
          user_id?: string
        }
        Relationships: []
      }
      voter_guide_dates: {
        Row: {
          county_fips: string | null
          created_at: string
          election_date: string
          ends_on: string | null
          id: string
          kind: string
          label: string
          note: string | null
          source_name: string | null
          source_url: string | null
          starts_on: string
          state: string
          updated_at: string
          verification_status: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          county_fips?: string | null
          created_at?: string
          election_date: string
          ends_on?: string | null
          id?: string
          kind: string
          label: string
          note?: string | null
          source_name?: string | null
          source_url?: string | null
          starts_on: string
          state: string
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          county_fips?: string | null
          created_at?: string
          election_date?: string
          ends_on?: string | null
          id?: string
          kind?: string
          label?: string
          note?: string | null
          source_name?: string | null
          source_url?: string | null
          starts_on?: string
          state?: string
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      voter_guide_sites: {
        Row: {
          address: string
          county_fips: string
          created_at: string
          election_date: string
          hours: string | null
          id: string
          name: string
          precinct_key: string | null
          room: string | null
          site_type: string
          source_name: string | null
          source_url: string | null
          state: string
          updated_at: string
          verification_status: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          county_fips: string
          created_at?: string
          election_date: string
          hours?: string | null
          id?: string
          name: string
          precinct_key?: string | null
          room?: string | null
          site_type: string
          source_name?: string | null
          source_url?: string | null
          state: string
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          address?: string
          county_fips?: string
          created_at?: string
          election_date?: string
          hours?: string | null
          id?: string
          name?: string
          precinct_key?: string | null
          room?: string | null
          site_type?: string
          source_name?: string | null
          source_url?: string | null
          state?: string
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      voting_plan: {
        Row: {
          created_at: string
          election_id: string
          id: string
          steps: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          election_id: string
          id?: string
          steps?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          election_id?: string
          id?: string
          steps?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      voting_plan_items: {
        Row: {
          ballot_item_id: string | null
          created_at: string
          id: string
          notes: string | null
          selected_candidate_id: string | null
          selected_position: string | null
          voting_plan_id: string
        }
        ComputedFields: never
        Insert: {
          ballot_item_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          selected_candidate_id?: string | null
          selected_position?: string | null
          voting_plan_id: string
        }
        Update: {
          ballot_item_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          selected_candidate_id?: string | null
          selected_position?: string | null
          voting_plan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "voting_plan_items_ballot_item_id_fkey"
            columns: ["ballot_item_id"]
            isOneToOne: false
            referencedRelation: "ballot_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voting_plan_items_selected_candidate_id_fkey"
            columns: ["selected_candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voting_plan_items_voting_plan_id_fkey"
            columns: ["voting_plan_id"]
            isOneToOne: false
            referencedRelation: "voting_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      voting_plans: {
        Row: {
          created_at: string
          election_date: string | null
          election_id: string
          exported_at: string | null
          id: string
          notes: string | null
          plan_complete: boolean | null
          polling_location: string | null
          polling_location_name: string | null
          reminder_time: string | null
          reminders_enabled: boolean
          status: string
          transport_method: string | null
          updated_at: string
          user_id: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          election_date?: string | null
          election_id: string
          exported_at?: string | null
          id?: string
          notes?: string | null
          plan_complete?: boolean | null
          polling_location?: string | null
          polling_location_name?: string | null
          reminder_time?: string | null
          reminders_enabled?: boolean
          status?: string
          transport_method?: string | null
          updated_at?: string
          user_id: string
          zip_code?: string | null
        }
        Update: {
          created_at?: string
          election_date?: string | null
          election_id?: string
          exported_at?: string | null
          id?: string
          notes?: string | null
          plan_complete?: boolean | null
          polling_location?: string | null
          polling_location_name?: string | null
          reminder_time?: string | null
          reminders_enabled?: boolean
          status?: string
          transport_method?: string | null
          updated_at?: string
          user_id?: string
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "voting_plans_election_id_fkey"
            columns: ["election_id"]
            isOneToOne: false
            referencedRelation: "elections"
            referencedColumns: ["id"]
          },
        ]
      }
      zip_investment_cache: {
        Row: {
          created_at: string | null
          data_sources: string[] | null
          fiscal_year: string
          flags_json: Json | null
          id: string
          level: string
          meta_json: Json | null
          projects_json: Json | null
          refreshed_at: string | null
          total_investment: number | null
          vendors_json: Json | null
          zip_code: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data_sources?: string[] | null
          fiscal_year?: string
          flags_json?: Json | null
          id?: string
          level: string
          meta_json?: Json | null
          projects_json?: Json | null
          refreshed_at?: string | null
          total_investment?: number | null
          vendors_json?: Json | null
          zip_code: string
        }
        Update: {
          created_at?: string | null
          data_sources?: string[] | null
          fiscal_year?: string
          flags_json?: Json | null
          id?: string
          level?: string
          meta_json?: Json | null
          projects_json?: Json | null
          refreshed_at?: string | null
          total_investment?: number | null
          vendors_json?: Json | null
          zip_code?: string
        }
        Relationships: []
      }
    }
    Views: {
      civic_budget_percent_of_total: {
        Row: {
          amount: number | null
          category: string | null
          data_source: string | null
          department_or_fund: string | null
          fiscal_year: string | null
          geoid: string | null
          id: string | null
          last_verified_at: string | null
          office_id: string | null
          percent_of_total: number | null
          revenue_or_expense: string | null
          source_url: string | null
          total_amount: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "civic_budgets_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "civic_offices"
            referencedColumns: ["id"]
          },
        ]
      }
      civic_budget_year_over_year: {
        Row: {
          amount: number | null
          category: string | null
          change_amount: number | null
          change_percent: number | null
          department_or_fund: string | null
          fiscal_year: string | null
          geoid: string | null
          id: string | null
          prior_amount: number | null
          prior_fiscal_year: string | null
          revenue_or_expense: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      civic_office_pending_changes: {
        Row: {
          candidate_id: string | null
          contest_ref: string | null
          data_type: string | null
          extracted_at: string | null
          field_changed: string | null
          id: string | null
          new_value: string | null
          note: string | null
          office_id: string | null
          old_value: string | null
          origin: string | null
          proposed: Json | null
          reported_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source_id: string | null
          status: string | null
          target_id: string | null
          target_table: string | null
        }
        ComputedFields: never
        Insert: {
          candidate_id?: string | null
          contest_ref?: string | null
          data_type?: string | null
          extracted_at?: string | null
          field_changed?: string | null
          id?: string | null
          new_value?: string | null
          note?: string | null
          office_id?: string | null
          old_value?: string | null
          origin?: string | null
          proposed?: Json | null
          reported_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          status?: string | null
          target_id?: string | null
          target_table?: string | null
        }
        Update: {
          candidate_id?: string | null
          contest_ref?: string | null
          data_type?: string | null
          extracted_at?: string | null
          field_changed?: string | null
          id?: string | null
          new_value?: string | null
          note?: string | null
          office_id?: string | null
          old_value?: string | null
          origin?: string | null
          proposed?: Json | null
          reported_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          status?: string | null
          target_id?: string | null
          target_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "civic_office_pending_changes_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "civic_offices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "civic_office_pending_changes_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "civic_data_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "civic_office_pending_changes_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "civic_office_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      civic_office_sources: {
        Row: {
          active: boolean | null
          ballot_election_date: string | null
          ballot_state: string | null
          check_frequency_hours: number | null
          created_at: string | null
          data_type: string | null
          geoid: string | null
          id: string | null
          is_official: boolean | null
          jurisdiction_level: string | null
          kind: string | null
          label: string | null
          last_changed_at: string | null
          last_checked_at: string | null
          last_error: string | null
          last_page_text: string | null
          last_result: Json | null
          last_success_at: string | null
          race_id: string | null
          read_method: string | null
          source_health: string | null
          source_url: string | null
          target_table: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          ballot_election_date?: string | null
          ballot_state?: string | null
          check_frequency_hours?: number | null
          created_at?: string | null
          data_type?: string | null
          geoid?: string | null
          id?: string | null
          is_official?: boolean | null
          jurisdiction_level?: string | null
          kind?: string | null
          label?: string | null
          last_changed_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          last_page_text?: string | null
          last_result?: Json | null
          last_success_at?: string | null
          race_id?: string | null
          read_method?: string | null
          source_health?: string | null
          source_url?: string | null
          target_table?: string | null
        }
        Update: {
          active?: boolean | null
          ballot_election_date?: string | null
          ballot_state?: string | null
          check_frequency_hours?: number | null
          created_at?: string | null
          data_type?: string | null
          geoid?: string | null
          id?: string | null
          is_official?: boolean | null
          jurisdiction_level?: string | null
          kind?: string | null
          label?: string | null
          last_changed_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          last_page_text?: string | null
          last_result?: Json | null
          last_success_at?: string | null
          race_id?: string | null
          read_method?: string | null
          source_health?: string | null
          source_url?: string | null
          target_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "civic_office_sources_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "election_races"
            referencedColumns: ["id"]
          },
        ]
      }
      user_level: {
        Row: {
          stage_name: string | null
          total_points: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      accept_org_invite: {
        Args: { _token: string }
        Returns: {
          invite_id: string
          org_id: string
          org_name: string
          org_slug: string
          role: string
        }[]
      }
      activate_district_batch: {
        Args: { _batch: string; _on: boolean }
        Returns: number
      }
      add_manual_office:
        | {
            Args: {
              _current_holder: string
              _data_source: string
              _geoid: string
              _jurisdiction_level: string
              _office_title: string
              _source_url: string
              _term_end: string
            }
            Returns: string
          }
        | {
            Args: {
              _current_holder: string
              _data_source: string
              _district_code?: string
              _district_type?: string
              _geoid: string
              _jurisdiction_level: string
              _office_title: string
              _source_url: string
              _term_end: string
            }
            Returns: string
          }
      admin_answer_ballot_help: {
        Args: { _id: string; _note: string }
        Returns: undefined
      }
      admin_find_user: {
        Args: { _email: string }
        Returns: {
          email: string
          id: string
          is_coordinator: boolean
        }[]
      }
      admin_list_ballot_help: {
        Args: Record<PropertyKey, never>
        Returns: {
          answered_at: string
          answered_note: string
          city_or_zip: string
          created_at: string
          has_address: boolean
          id: string
          state_code: string
          status: string
        }[]
      }
      admin_reveal_ballot_help: {
        Args: { _id: string }
        Returns: {
          reply_email: string
          street_address: string
        }[]
      }
      admin_rights_questions: {
        Args: Record<PropertyKey, never>
        Returns: {
          approved_at: string
          approver_email: string
          correct_index: number
          explanation: string
          id: string
          options: Json
          question: string
          sort: number
          state: string
          takeaway: string
          title: string
        }[]
      }
      admin_unverified_actions: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          id: string
          note: string
          office: string
          points: number
          user_id: string
        }[]
      }
      apply_ballot_finding_internal: {
        Args: { _actor: string; _id: string; _safe_only: boolean }
        Returns: string
      }
      apply_official_source_fixes: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      ask_categories_summary: {
        Args: { period_days: number }
        Returns: {
          category: string
          count: number
        }[]
      }
      ask_top_zips: {
        Args: { limit_count?: number; period_days: number }
        Returns: {
          count: number
          zip_code: string
        }[]
      }
      autocab_claim_operation: {
        Args: {
          _actor: string
          _fingerprint: string
          _id: string
          _mode: string
        }
        Returns: boolean
      }
      autocab_finish_cancel: {
        Args: { _actor: string; _id: string }
        Returns: undefined
      }
      autocab_finish_operation: {
        Args: { _booking_id: string; _id: string }
        Returns: undefined
      }
      award_lesson_badges: { Args: { _uid: string }; Returns: undefined }
      award_lesson_completion: {
        Args: {
          _lesson_id: string
          _quiz_score: number
          _time_spent_seconds: number
        }
        Returns: {
          new_streak: number
          new_total_xp: number
          xp_awarded: number
        }[]
      }
      award_points: {
        Args: { _event: string; _points: number; _source: string; _uid: string }
        Returns: number
      }
      award_report_unlock: { Args: { _session_id: string }; Returns: number }
      can_open_lesson: { Args: { _lesson_id: string }; Returns: boolean }
      challenge_zip_board: {
        Args: { _challenge: string }
        Returns: {
          eligible: number
          participants: number
          participation_rate: number
          rank: number
          total_count: number
          zip_code: string
        }[]
      }
      challenge_zip_board_admin: {
        Args: { _challenge: string }
        Returns: {
          eligible: number
          participants: number
          participation_rate: number
          shown: boolean
          total_count: number
          zip_code: string
        }[]
      }
      choose_identity_dimension: {
        Args: { _session_id?: string; _slug: string }
        Returns: Json
      }
      city_search_again: { Args: { _id: string }; Returns: string }
      city_top_identity: {
        Args: Record<PropertyKey, never>
        Returns: {
          area: string
          label: string
          people: number
        }[]
      }
      claim_cities_for_discovery: {
        Args: { _limit: number }
        Returns: {
          county_geoid: string | null
          discovered_at: string | null
          first_requested_at: string
          id: string
          last_error: string | null
          notes: string | null
          notified_at: string | null
          place_geoid: string
          place_name: string | null
          proposed_sources: NonNullable<Json>
          requested_by_count: number
          reviewed_at: string | null
          reviewed_by: string | null
          school_district_geoid: string | null
          state: string | null
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "city_onboarding"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_promo_code: {
        Args: { _code: string; _user_id: string }
        Returns: Json
      }
      claim_ride_email_alert: {
        Args: { _actor?: string; _id: string; _kind: string }
        Returns: string
      }
      claim_rider_email: {
        Args: { _attempt: string; _hash: string; _kind: string; _ride: string }
        Returns: string
      }
      claim_ztrip_dispatch_email: {
        Args: {
          _event_id?: string
          _sample_actor?: string
          _sample_id?: string
        }
        Returns: string
      }
      code_redemption_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean
          code: string
          early_signups: number
          first_redemption: string
          label: string
          last_redemption: string
          max_redemptions: number
          redeemed_count: number
        }[]
      }
      code_redemptions_by_day: {
        Args: { period_days: number }
        Returns: {
          count: number
          date: string
        }[]
      }
      complete_compass_session: {
        Args: {
          _personalization: boolean
          _research: boolean
          _session_id: string
        }
        Returns: Json
      }
      consume_ask_question: {
        Args: {
          _count: boolean
          _hours?: number
          _limit?: number
          _user_id: string
        }
        Returns: Json
      }
      create_driver_location_session: {
        Args: { _actor: string; _hash: string; _label: string }
        Returns: Json
      }
      delete_my_compass_data: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      dimension_lesson: {
        Args: { _ascending: boolean; _exclude?: string[]; _uid: string }
        Returns: string
      }
      dispatch_due_surveys: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      dispatch_survey_internal: {
        Args: { _survey_id: string }
        Returns: number
      }
      district_batches: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_count: number
          district_type: string
          feature_count: number
          import_batch_id: string
          imported_at: string
          jurisdiction_geoid: string
          names: string[]
          source_url: string
        }[]
      }
      driver_location_ping: {
        Args: { _consent: boolean; _hash: string; _point?: Json }
        Returns: Json
      }
      end_challenge: {
        Args: { _challenge: string; _zip: string }
        Returns: Json
      }
      evaluate_compass_demo: {
        Args: { p_event_slug: string; p_scores: Json }
        Returns: Json
      }
      export_my_data: { Args: Record<PropertyKey, never>; Returns: Json }
      free_episode_ids: { Args: Record<PropertyKey, never>; Returns: string[] }
      get_active_demo_event: {
        Args: { p_slug: string }
        Returns: {
          label: string
          slug: string
        }[]
      }
      get_episode_like_count: { Args: { _episode_id: string }; Returns: number }
      get_invite_by_token: {
        Args: { _token: string }
        Returns: {
          accepted_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          org_id: string
          org_name: string
          org_slug: string
          role: string
        }[]
      }
      get_my_challenge: { Args: Record<PropertyKey, never>; Returns: Json }
      get_my_city_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          place_name: string
          status: string
        }[]
      }
      get_my_journey: { Args: Record<PropertyKey, never>; Returns: Json }
      get_my_offices: {
        Args: { _user_id?: string }
        Returns: {
          current_holder: string
          district_code: string
          district_type: string
          id: string
          jurisdiction_level: string
          last_verified_at: string
          match_level: string
          office_title: string
          source_url: string
          term_end: string
        }[]
      }
      get_my_path: { Args: Record<PropertyKey, never>; Returns: Json }
      get_my_research_surveys: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_my_zip_investment: {
        Args: { _fiscal_year?: string; _zip: string }
        Returns: {
          created_at: string | null
          data_sources: string[] | null
          fiscal_year: string
          flags_json: Json | null
          id: string
          level: string
          meta_json: Json | null
          projects_json: Json | null
          refreshed_at: string | null
          total_investment: number | null
          vendors_json: Json | null
          zip_code: string
        }[]
        SetofOptions: {
          from: "*"
          to: "zip_investment_cache"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_plus_brand_logos: {
        Args: Record<PropertyKey, never>
        Returns: {
          dark_url: string
          light_url: string
        }[]
      }
      get_state_from_zip: { Args: { zip: string }; Returns: string }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_plus_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      home_city_updates: { Args: Record<PropertyKey, never>; Returns: Json }
      import_district_boundary: {
        Args: {
          _batch: string
          _district_code: string
          _district_type: string
          _geojson: Json
          _jurisdiction_geoid: string
          _name: string
          _source_url: string
        }
        Returns: string
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_lesson_done: {
        Args: { _lesson: string; _uid: string }
        Returns: boolean
      }
      is_office_reviewer: { Args: { _user_id: string }; Returns: boolean }
      is_org_admin: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_org_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_plus: { Args: { _user_id: string }; Returns: boolean }
      is_program_admin: { Args: { _user_id: string }; Returns: boolean }
      is_public_clip_media: { Args: { _name: string }; Returns: boolean }
      is_public_episode_poster: { Args: { _name: string }; Returns: boolean }
      is_ride_coordinator: { Args: { _user_id: string }; Returns: boolean }
      is_verified_student: { Args: { _user_id: string }; Returns: boolean }
      journey_research_stats: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      lesson_brief: { Args: { _id: string }; Returns: Json }
      list_office_reviewers: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          user_id: string
        }[]
      }
      list_published_episodes: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          date: string
          description: string
          id: string
          is_free: boolean
          playable: boolean
          sort_order: number
          title: string
          topic: string
          topic_emoji: string
          video_url: string
        }[]
      }
      list_ride_coordinators: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          id: string
        }[]
      }
      load_kceb_precincts: {
        Args: { _fc: Json; _source: string }
        Returns: Json
      }
      log_civic_action: {
        Args: { _note?: string; _office_id?: string }
        Returns: Json
      }
      log_demo_completion: {
        Args: {
          p_completion_id?: string
          p_duration: number
          p_event_slug: string
          p_persona_key: string
          p_top_issues: string[]
        }
        Returns: string
      }
      log_episode_video_access: {
        Args: {
          _context?: Json
          _episode_id: string
          _user_id: string
          _video_path?: string
        }
        Returns: {
          granted: boolean
          reason: string
        }[]
      }
      match_district_codes: {
        Args: { _lat: number; _lon: number }
        Returns: Json
      }
      my_plus_access: { Args: Record<PropertyKey, never>; Returns: boolean }
      my_ride_demo_access: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      next_stage_lesson: {
        Args: { _exclude?: string[]; _uid: string }
        Returns: string
      }
      norm_office_title: { Args: { t: string }; Returns: string }
      notification_candidates: {
        Args: { _day: string; _uid: string }
        Returns: {
          body: string
          dedupe_key: string
          kind: string
          link: string
          rank: number
          title: string
        }[]
      }
      office_recent_decisions: {
        Args: Record<PropertyKey, never>
        Returns: {
          field_changed: string
          id: string
          new_value: string
          office_title: string
          origin: string
          reviewed_at: string
          reviewer_email: string
          status: string
        }[]
      }
      office_reviewer_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      owns_compass_session: { Args: { _session_id: string }; Returns: boolean }
      persona_evidence: {
        Args: { _persona: string; _uid: string }
        Returns: string
      }
      persona_label: { Args: { _scores: Json }; Returns: Json }
      platform_health: { Args: Record<PropertyKey, never>; Returns: Json }
      precinct_for_point: {
        Args: { lat: number; lon: number }
        Returns: string
      }
      preview_survey_targets: { Args: { _filter: Json }; Returns: number }
      propose_office_district: {
        Args: {
          _district_code: string
          _district_type: string
          _office_id: string
        }
        Returns: string
      }
      purge_driver_location_points: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      queue_daily_notifications: { Args: { _day?: string }; Returns: number }
      recompute_next_step: { Args: { _uid: string }; Returns: undefined }
      redeem_code: { Args: { p_code: string }; Returns: Json }
      refresh_challenge_progress: {
        Args: { _challenge: string }
        Returns: number
      }
      refresh_city_active: { Args: { _place: string }; Returns: undefined }
      report_budget_issue: {
        Args: { _budget_id: string; _correct_value: string; _note: string }
        Returns: string
      }
      report_office_issue: {
        Args: {
          _correct_value: string
          _field: string
          _note: string
          _office_id: string
        }
        Returns: string
      }
      request_city_onboarding: {
        Args: {
          _county: string
          _name: string
          _place: string
          _school: string
          _state: string
        }
        Returns: string
      }
      research_survey_results: { Args: { _survey_id: string }; Returns: Json }
      research_survey_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      review_ballot_finding: {
        Args: { _approve: boolean; _id: string }
        Returns: string
      }
      review_office_change: {
        Args: { _approve: boolean; _change_id: string }
        Returns: string
      }
      revoke_driver_location_session: {
        Args: { _actor: string; _id: string }
        Returns: boolean
      }
      ride_paused_ids: { Args: Record<PropertyKey, never>; Returns: string[] }
      ride_unmet_demand: {
        Args: Record<PropertyKey, never>
        Returns: {
          n: number
          reason: string
          requested_date: string
        }[]
      }
      ride_waitlist_calls_due: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          phone: string
          reason: string
          requested_date: string
        }[]
      }
      ride_waitlist_list: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          has_account: boolean
          has_phone: boolean
          id: string
          state_code: string
          texted_at: string
          texted_count: number
        }[]
      }
      ride_waitlist_phone: { Args: { _id: string }; Returns: string }
      save_voting_plan: {
        Args: { _election_id: string; _steps: Json }
        Returns: {
          points_awarded: number
          steps: Json
        }[]
      }
      send_research_survey: { Args: { _survey_id: string }; Returns: number }
      set_city_review: {
        Args: { _action: string; _id: string }
        Returns: string
      }
      set_contest_verification: {
        Args: { _contest_ids: string[]; _note?: string; _status: string }
        Returns: {
          contest_id: string
          new_status: string
          old_status: string
        }[]
      }
      set_my_consent: {
        Args: { _personalization?: boolean; _research?: boolean }
        Returns: Json
      }
      set_office_reviewer: {
        Args: { _email: string; _grant: boolean }
        Returns: string
      }
      set_ride_coordinator: {
        Args: { _on: boolean; _user_id: string }
        Returns: undefined
      }
      set_rights_question_approval: {
        Args: { _approve: boolean; _id: string }
        Returns: undefined
      }
      signups_by_day: {
        Args: { period_days: number }
        Returns: {
          count: number
          date: string
        }[]
      }
      stage_name_for: { Args: { _points: number }; Returns: string }
      stop_driver_location_session: { Args: { _hash: string }; Returns: Json }
      submit_research_survey: {
        Args: { _answers: Json; _survey_id: string }
        Returns: number
      }
      super_admin_emails: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
        }[]
      }
      survey_matches: {
        Args: { _filter: Json; _uid: string }
        Returns: boolean
      }
      ztrip_dispatch_fingerprint: {
        Args: {
          _ride: Omit<
            Database["public"]["Tables"]["ride_requests"]["Row"],
            Database["public"]["Tables"]["ride_requests"]["ComputedFields"]
          >
        }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "program_admin"
        | "user"
        | "reviewer"
        | "ride_coordinator"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "super_admin",
        "program_admin",
        "user",
        "reviewer",
        "ride_coordinator",
      ],
    },
  },
} as const
