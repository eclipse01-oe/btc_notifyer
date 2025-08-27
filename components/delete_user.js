import { useUser } from '@clerk/clerk-expo';
const { user } = useUser();
// user?.id -> pass to your backend endpoint to delete

// const userId = process.argv[2]; to be used as follow
// $env:CLERK_SECRET_KEY="sk_live_or_test_..."
// node delete-user.mjs USER_ID

const userId = user?.id;

if (!userId) { console.error('Usage: node delete-user.js <userId>'); process.exit(1); }

const res = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${process.env.CLERK_SECRET_KEY}` },
});

if (!res.ok) {
  console.error('Failed:', res.status, await res.text());
  process.exit(1);
}
console.log('Deleted user', userId);

