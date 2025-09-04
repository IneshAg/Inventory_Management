import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cwtgevkruxufzwqcbxxo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3dGdldmtydXh1Znp3cWNieHhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2NzU1NjgsImV4cCI6MjA3MjI1MTU2OH0.lkIEjCymRet9UVNdYtCDBp42izk8VYqoweTX-Kv8cUs'

export const supabase = createClient(supabaseUrl, supabaseKey)

export interface Product {
  id?: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
  created_at?: string;
}