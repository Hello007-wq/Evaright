# Evaright School Portal - Integration Guide

Welcome to the Evaright School Portal! This guide will help you connect this frontend to a real database using **Supabase** and set up a payment gateway using **Paynow**.

---

## 1. Supabase Database Integration (Recommended)

Supabase is the perfect backend for this project. It provides Authentication, Database, and Realtime features with almost zero setup.

### Step 1: Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign in.
2. Click **New Project** and name it "Evaright School".
3. Set a database password and choose a region close to your users.

### Step 2: Get Your API Keys
1. In your Supabase dashboard, go to **Project Settings** > **API**.
2. Copy the `Project URL` and the `anon public` key.
3. In this project, create a `.env.local` file (if not already present) and add:
   ```env
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

### Step 3: Setup Tables (Schema)
Go to the **SQL Editor** in Supabase and run these queries to create your tables:

```sql
-- Students/Parents Profile Table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  first_name text,
  last_name text,
  phone text,
  role text check (role in ('student', 'parent', 'admin')),
  grade text,
  student_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Notices Table
create table notices (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  date date default current_date,
  author_id uuid references auth.users,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Fees Table
create table fees (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users,
  term text,
  amount decimal,
  status text default 'unpaid',
  payment_date timestamp with time zone
);
```

### Step 4: Connecting the Frontend
1. Install the Supabase client: `bun add @supabase/supabase-js`.
2. Create `src/lib/supabase.ts`:
   ```typescript
   import { createClient } from '@supabase/supabase-js';
   const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
   const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
   export const supabase = createClient(supabaseUrl, supabaseAnonKey);
   ```

---

## 2. Paynow Payment Gateway Integration

Paynow is a popular payment gateway in Zimbabwe that supports EcoCash, OneMoney, Telecash, and Visa/Mastercard.

### Step 1: Create a Paynow Account
1. Sign up at [paynow.co.zw](https://www.paynow.co.zw).
2. Go to **Integration** > **Create/Edit Integration**.
3. Choose **Messaging/Website** integration.
4. Note your **Integration ID** and **Integration Key**.

### Step 2: Backend Integration (Edge Function)
Payments must be handled server-side for security. Use a Blink Edge Function:

1. Create `functions/paynow/index.ts`:
   ```typescript
   import { Paynow } from "npm:paynow";

   Deno.serve(async (req) => {
     const { amount, email, studentName } = await req.json();
     
     const paynow = new Paynow(
       Deno.env.get("PAYNOW_ID")!,
       Deno.env.get("PAYNOW_KEY")!
     );

     const payment = paynow.createPayment(`Fee Payment - ${studentName}`, email);
     payment.add("School Fees", amount);

     const response = await paynow.send(payment);
     
     if (response.success) {
       return new Response(JSON.stringify({ url: response.redirectUrl }), {
         headers: { "Content-Type": "application/json" },
       });
     }
     
     return new Response("Payment Failed", { status: 400 });
   });
   ```

### Step 3: Trigger Payment from Frontend
In `src/pages/dashboard/Fees.tsx`, update the payment button:

```typescript
const handlePayment = async () => {
  const response = await fetch('/api/paynow', {
    method: 'POST',
    body: JSON.stringify({
      amount: feeStructure.total,
      email: user.email,
      studentName: user.name
    })
  });
  const { url } = await response.json();
  window.location.href = url; // Redirects to Paynow
};
```

---

## 3. Helpful Resources (Videos)

- **Supabase Crash Course**: [Watch on YouTube](https://www.youtube.com/watch?v=2W7POjFbS9o)
- **React + Supabase Auth**: [Watch on YouTube](https://www.youtube.com/watch?v=68E6Xsh_j_8)
- **Paynow Developer Guide**: [Visit Official Docs](https://developers.paynow.co.zw/)

---

## Need Help?
This frontend is built to be "plug-and-play". Simply swap out the mock data in `src/lib/mock-data/school.ts` with real `useEffect` hooks that fetch from Supabase!
