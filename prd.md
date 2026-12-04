# Product Requirements Document (PRD)
**Project Name:** SubLease (Direct Managed Subscription-Splitting Platform)  
**Design Direction:** Warm Editorial Light Mode (`Sand / Ink / Crisp 1px Borders`, Geist Typography)  
**Target Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Supabase (Auth, Postgres, Cron/Edge Functions), Paystack + Stablecoin Checkout (USDT/USDC)

---

## 1. Executive Summary & Business Model

### The Model
SubLease is a direct-to-consumer (B2C) subscription-splitting platform. Rather than running a peer-to-peer marketplace where third-party sellers flake, change passwords, or cause refund disputes, **SubLease acts as the sole operator**. 

The operator purchases and funds master family and team subscriptions (Spotify Family, YouTube Premium Family, Apple One, Canva Pro Teams, Netflix) and leases individual seat access directly to customers at a retail markup.

### Core Strategic Advantages
* **Zero Seller Flaking:** Every master account is owned and funded in-house, ensuring reliable invites and uninterrupted uptime.
* **Instant Fulfillment:** Automated seat allocation unlocks access immediately after payment confirmation—no waiting hours for manual approval.
* **High Unit Margins:** The operator captures 100% of the spread between wholesale master plan costs and cumulative seat revenue (typically **60%–115% ROI per master account**).
* **Near-Zero Refund Disputes:** Automated inventory locking, upfront policy acknowledgement, and instant seat replacement eliminate support bottlenecks.

---

## 2. Unit Economics & Pricing Structure

| Service | Master Plan Cost / Mo | Sellable Slots | Slot Price / Mo | Gross Revenue / Mo | Net Profit / Account |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Spotify Premium (Family)** | ₦2,500 | 6 seats | ₦900 | ₦5,400 | **+₦2,900 (116% ROI)** |
| **YouTube Premium (Family)** | ₦2,800 | 6 seats | ₦1,000 | ₦6,000 | **+₦3,200 (114% ROI)** |
| **Apple One (Family)** | ₦4,200 | 6 seats | ₦1,300 | ₦7,800 | **+₦3,600 (85% ROI)** |
| **Canva Pro (Team)** | ₦8,500 | 5 seats | ₦2,800 | ₦14,000 | **+₦5,500 (64% ROI)** |
| **Netflix (Shared Profile)** | ₦5,000 | 4 seats | ₦2,200 | ₦8,800 | **+₦3,800 (76% ROI)** |

*Break-even occurs at 50% occupancy (e.g., 3 of 6 seats sold); remaining seats generate pure net margin.*

---

## 3. Core Product Flows & Automation

### 3.1 Automated Inventory Pool (Seat Allocation Engine)
Master accounts are pre-loaded into the **Admin Inventory Pool**, with each master account mapped to `N` discrete **Slot Records** (`Slot 1` through `Slot N`).
1. **Checkout Lock:** When a user initiates checkout, the system atomically locks one `available` slot for `10 minutes` (`locked_until`) to prevent race-condition overselling.
2. **Payment Confirmation:** Upon Paystack or crypto webhook verification, the slot transitions to `occupied`, assigns to the user for `30 × plan_months` days, and triggers instant fulfillment.
3. **Auto-Rollover:** Once Account #01 reaches capacity, new checkouts automatically route to Account #02. If all slots for a service are occupied, the storefront dynamically displays `Sold Out`.

### 3.2 Two Fulfillment Modes
1. **Mode A: Official Family / Team Invite** *(Spotify, YouTube Premium, Apple One, Canva Pro)*
   * Customer enters their personal account email during checkout.
   * System immediately displays the pre-loaded Family Invite Link and region/address instructions inside their dashboard (or queues an email invite).
   * Customer retains their personal login, playlists, watch history, and cloud files.
2. **Mode B: Encrypted Profile Vault** *(Netflix, Crunchyroll, Shared AI/VPN Tools)*
   * Each slot maps to a dedicated **Profile Name + 4-Digit Profile PIN** (e.g., `Profile: Seat 3 · PIN: 7391`).
   * Master credentials are encrypted at rest (`AES-256-GCM`) and revealed only inside authenticated customer dashboards via a `Reveal Credentials` drawer.
   * Updating a master password once in `/admin` immediately updates the credentials for all active seat holders on that account.

### 3.3 Deterministic Expiry & Seat Reclamation
* **T-72 Hours & T-24 Hours:** Automated email + WhatsApp reminder sent with a 1-click renewal link.
* **T+0 (Exact Expiry Timestamp):** Scheduled cron job marks expired subscriptions as `expired` and moves the slot to `pending_removal` in the Admin Action Queue so the operator can revoke the invite/rotate the PIN and re-list the seat.

---

## 4. Functional Requirements

### 4.1 Customer Storefront & Dashboard
* **Catalog & Duration Toggle:** Interactive duration selector (`1 Mo`, `3 Mo (-5%)`, `6 Mo (-10%)`) with live seat availability indicators (`4 seats open`).
* **Frictionless Checkout:** Collects customer email, WhatsApp number (for renewal reminders), and target invite email. Supports Paystack (Bank Transfer, Card, USSD) and Stablecoins (USDT/USDC).
* **Policy Guardrail:** Mandatory pre-checkout acknowledgement checkbox stating digital goods are non-refundable once delivered, backed by a 100% free seat replacement guarantee.
* **Customer Dashboard (`/dashboard`):**
  * Active lease cards showing live countdown (`ACTIVE · 28 DAYS REMAINING`).
  * Secure `Open Invite Link` or `Reveal Credentials` modal with one-click copy.
  * One-click `Extend Lease` button to add 30/90/180 days to the current expiry date.

### 4.2 Private Admin Command Center (`/admin`)
* **Master Account Manager:** Add/edit master accounts (service, label, master email, encrypted password, invite URL, invite address, monthly cost, next billing date, max slots).
* **Daily Action Queue:**
  * **Pending Email Invites:** Orders requiring manual email invitation dispatch (for Apple One / Canva).
  * **Expired Seats to Revoke:** Exact list of expired users and corresponding master accounts with a `Confirm Removed & Re-list Seat` button.
  * **Master Billing Alerts:** Notifies admin 3 days before a master subscription card renews.
* **Financial Overview:** Tracks Gross Revenue, Master Subscription Costs, Net Margin, and Active Seat Occupancy Rate.

---

## 5. Database Schema (Supabase PostgreSQL)

1. `users`
   * `id` (uuid, PK), `email` (text), `whatsapp_phone` (text), `role` (`customer` | `admin`), `created_at` (timestamptz)
2. `services`
   * `id` (uuid, PK), `name` (text), `slug` (text, unique), `category` (text), `solo_price` (numeric), `slot_price_1m` (numeric), `slot_price_3m` (numeric), `slot_price_6m` (numeric), `fulfillment_type` (`invite_link` | `email_invite` | `credential_vault`), `setup_instructions` (text), `is_active` (boolean)
3. `master_accounts`
   * `id` (uuid, PK), `service_id` (uuid, FK), `label` (text), `master_email` (text), `master_password_ciphertext` (text), `invite_url` (text), `invite_address` (text), `monthly_cost` (numeric), `next_billing_date` (date), `max_slots` (int), `status` (`active` | `full` | `suspended`)
4. `slots`
   * `id` (uuid, PK), `master_account_id` (uuid, FK), `slot_number` (int), `profile_name` (text), `profile_pin` (text), `status` (`available` | `locked` | `occupied` | `pending_removal`), `locked_until` (timestamptz), `current_subscription_id` (uuid, nullable)
5. `subscriptions`
   * `id` (uuid, PK), `user_id` (uuid, FK), `service_id` (uuid, FK), `slot_id` (uuid, FK), `target_invite_email` (text), `plan_months` (int), `amount_paid` (numeric), `payment_rail` (`paystack` | `crypto`), `payment_ref` (text, unique), `starts_at` (timestamptz), `expires_at` (timestamptz), `status` (`pending_fulfillment` | `active` | `expired`)

---

## 6. Build Roadmap

* **Phase 1 (Week 1) — Storefront, Inventory Engine & Paystack:**
  * Implement Supabase schema + RLS + atomic slot-locking RPC function.
  * Build Next.js landing page, plan selector, checkout flow, and Paystack webhook handler.
  * Launch with 3 high-demand invite services: **Spotify Premium, YouTube Premium, and Apple One**.
* **Phase 2 (Week 2) — Admin Command Center & PIN Vault:**
  * Build `/admin` inventory pool manager, expiry revocation queue, and `AES-256-GCM` credential vault for **Netflix** and **Canva Pro**.
* **Phase 3 (Week 3) — Automated Expiry Cron & Stablecoin Rail:**
  * Configure hourly Supabase Edge Function for expiry transitions and 72-hour renewal reminders, plus USDT/USDC checkout support.