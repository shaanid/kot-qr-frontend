import { Suspense } from "react";
import { getCurrentUser } from "../../auth/dal";
import { AccountCard, AccountCardSkeleton } from "./AccountCard";

async function CurrentAccount() {
  const user = await getCurrentUser();
  return <AccountCard user={user} />;
}

/**
 * Server-rendered account card. Verifies the session with the API and
 * streams in behind Suspense so the rest of the shell renders instantly.
 */
export function Account() {
  return (
    <Suspense fallback={<AccountCardSkeleton />}>
      <CurrentAccount />
    </Suspense>
  );
}
