import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";

export function openWeb(url: string): void {
  WebBrowser.openBrowserAsync(url).catch(() => {
    void Linking.openURL(url);
  });
}

export function callPhone(phone: string): void {
  void Linking.openURL(`tel:${phone.replace(/[^\d+]/g, "")}`);
}
