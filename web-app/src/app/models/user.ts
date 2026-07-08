export interface User {
  id: number;
  name: string;
  email: string;
  tenant_id: number;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
}
