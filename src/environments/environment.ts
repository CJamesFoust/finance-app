export interface Environment {
  production: boolean;
  supabaseUrl: string;
  supabaseKey: string;
}

export const environment: Environment = {
  production: false,
  supabaseUrl: 'https://oxmhlmbezmmvktygesqi.supabase.co',
  supabaseKey: 'sb_publishable_xHQG9--MyLOxMmYbMaNWvw_uaOi0PPY'
};