/**
 * Supabase database types — mirrors the SQL schema in supabase/schema.sql
 * Re-generate with: npx supabase gen types typescript --project-id <id>
 */
export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          username: string;
          email: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['user_profiles']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['user_profiles']['Insert']>;
      };
      workout_sessions: {
        Row: {
          id: string;
          user_id: string;
          routine_id: string;
          routine_title: string;
          started_at: string;
          completed_at: string | null;
          total_weight_kg: number | null;
          duration_minutes: number | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['workout_sessions']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['workout_sessions']['Insert']>;
      };
      workout_sets: {
        Row: {
          id: string;
          session_id: string;
          exercise_id: string;
          exercise_name: string;
          weight_kg: number;
          reps: number;
          completed_at: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['workout_sets']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['workout_sets']['Insert']>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
