import { redirect } from "next/navigation";

// Redirect old /friends URL to the new /explore page
export default function FriendsRedirect() {
  redirect("/explore");
}
