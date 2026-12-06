export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      athlete_correction_requests: {
        Row: {
          athlete_id: string
          created_at: string
          event_id: string
          id: string
          observation: string
          requested_by: string
          requested_by_name: string
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          resolved_by_name: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          created_at?: string
          event_id: string
          id?: string
          observation: string
          requested_by?: string
          requested_by_name: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          resolved_by_name?: string | null
          status?: string
        }
        Update: {
          athlete_id?: string
          created_at?: string
          event_id?: string
          id?: string
          observation?: string
          requested_by?: string
          requested_by_name?: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          resolved_by_name?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "athlete_correction_requests_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athletes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_correction_requests_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_correction_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_correction_requests_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      athletes: {
        Row: {
          bib_number: string | null
          birth_date: string | null
          category: string | null
          city: string | null
          cpf: string | null
          created_at: string
          custom_1: string | null
          custom_2: string | null
          custom_3: string | null
          custom_4: string | null
          custom_5: string | null
          distance: string | null
          email: string | null
          equipe: string | null
          event_id: string
          gender: string | null
          id: string
          kit_status: Database["public"]["Enums"]["kit_status"]
          kit_type: string | null
          modality: string | null
          name: string
          online_checkin_at: string | null
          payment_status: string
          phone: string | null
          registration_number: string | null
          registration_status: string
          shirt_size: string | null
        }
        ComputedFields: never
        Insert: {
          bib_number?: string | null
          birth_date?: string | null
          category?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          custom_1?: string | null
          custom_2?: string | null
          custom_3?: string | null
          custom_4?: string | null
          custom_5?: string | null
          distance?: string | null
          email?: string | null
          equipe?: string | null
          event_id: string
          gender?: string | null
          id?: string
          kit_status?: Database["public"]["Enums"]["kit_status"]
          kit_type?: string | null
          modality?: string | null
          name: string
          online_checkin_at?: string | null
          payment_status?: string
          phone?: string | null
          registration_number?: string | null
          registration_status?: string
          shirt_size?: string | null
        }
        Update: {
          bib_number?: string | null
          birth_date?: string | null
          category?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          custom_1?: string | null
          custom_2?: string | null
          custom_3?: string | null
          custom_4?: string | null
          custom_5?: string | null
          distance?: string | null
          email?: string | null
          equipe?: string | null
          event_id?: string
          gender?: string | null
          id?: string
          kit_status?: Database["public"]["Enums"]["kit_status"]
          kit_type?: string | null
          modality?: string | null
          name?: string
          online_checkin_at?: string | null
          payment_status?: string
          phone?: string | null
          registration_number?: string | null
          registration_status?: string
          shirt_size?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "athletes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          entity: string | null
          entity_id: string | null
          event_id: string | null
          id: string
          new_data: Json | null
          old_data: Json | null
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          event_id?: string | null
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          event_id?: string | null
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_settings: {
        Row: {
          id: string
          mode: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          mode?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          mode?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      deliveries: {
        Row: {
          athlete_id: string
          cancel_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          delivered_at: string
          delivered_by: string | null
          delivered_by_name: string | null
          delivery_type: Database["public"]["Enums"]["delivery_type"]
          event_id: string
          id: string
          identification_method: string
          kit_id: string | null
          kit_name: string | null
          location_id: string | null
          shirt_size: string | null
          status: Database["public"]["Enums"]["delivery_status"]
          third_party_cpf: string | null
          third_party_name: string | null
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          cancel_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          delivered_at?: string
          delivered_by?: string | null
          delivered_by_name?: string | null
          delivery_type?: Database["public"]["Enums"]["delivery_type"]
          event_id: string
          id?: string
          identification_method?: string
          kit_id?: string | null
          kit_name?: string | null
          location_id?: string | null
          shirt_size?: string | null
          status?: Database["public"]["Enums"]["delivery_status"]
          third_party_cpf?: string | null
          third_party_name?: string | null
        }
        Update: {
          athlete_id?: string
          cancel_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          delivered_at?: string
          delivered_by?: string | null
          delivered_by_name?: string | null
          delivery_type?: Database["public"]["Enums"]["delivery_type"]
          event_id?: string
          id?: string
          identification_method?: string
          kit_id?: string | null
          kit_name?: string | null
          location_id?: string | null
          shirt_size?: string | null
          status?: Database["public"]["Enums"]["delivery_status"]
          third_party_cpf?: string | null
          third_party_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deliveries_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athletes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliveries_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliveries_kit_id_fkey"
            columns: ["kit_id"]
            isOneToOne: false
            referencedRelation: "kits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliveries_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "pickup_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      event_members: {
        Row: {
          can_cancel_deliveries: boolean
          can_import_athletes: boolean
          created_at: string
          event_id: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_cancel_deliveries?: boolean
          can_import_athletes?: boolean
          created_at?: string
          event_id: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          can_cancel_deliveries?: boolean
          can_import_athletes?: boolean
          created_at?: string
          event_id?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_members_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          address: string | null
          allow_organizer_import: boolean
          archived: boolean
          athletes_lock_at: string | null
          city: string | null
          created_at: string
          created_by: string | null
          custom_field_labels: string[]
          description: string | null
          event_date: string | null
          event_time: string | null
          id: string
          logo_url: string | null
          modalities: string[]
          name: string
          pickup_address: string | null
          pickup_city: string | null
          pickup_info: string | null
          pickup_maps_url: string | null
          slug: string
          start_location: string | null
          state: string | null
          status: Database["public"]["Enums"]["event_status"]
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          allow_organizer_import?: boolean
          archived?: boolean
          athletes_lock_at?: string | null
          city?: string | null
          created_at?: string
          created_by?: string | null
          custom_field_labels?: string[]
          description?: string | null
          event_date?: string | null
          event_time?: string | null
          id?: string
          logo_url?: string | null
          modalities?: string[]
          name: string
          pickup_address?: string | null
          pickup_city?: string | null
          pickup_info?: string | null
          pickup_maps_url?: string | null
          slug: string
          start_location?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["event_status"]
        }
        Update: {
          address?: string | null
          allow_organizer_import?: boolean
          archived?: boolean
          athletes_lock_at?: string | null
          city?: string | null
          created_at?: string
          created_by?: string | null
          custom_field_labels?: string[]
          description?: string | null
          event_date?: string | null
          event_time?: string | null
          id?: string
          logo_url?: string | null
          modalities?: string[]
          name?: string
          pickup_address?: string | null
          pickup_city?: string | null
          pickup_info?: string | null
          pickup_maps_url?: string | null
          slug?: string
          start_location?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["event_status"]
        }
        Relationships: []
      }
      inventory: {
        Row: {
          created_at: string
          event_id: string
          id: string
          item_type: string
          low_stock_threshold: number
          quantity_current: number
          quantity_initial: number
          size: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          item_type?: string
          low_stock_threshold?: number
          quantity_current?: number
          quantity_initial?: number
          size: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          item_type?: string
          low_stock_threshold?: number
          quantity_current?: number
          quantity_initial?: number
          size?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      kit_items: {
        Row: {
          id: string
          kit_id: string
          name: string
          quantity: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          kit_id: string
          name: string
          quantity?: number
        }
        Update: {
          id?: string
          kit_id?: string
          name?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "kit_items_kit_id_fkey"
            columns: ["kit_id"]
            isOneToOne: false
            referencedRelation: "kits"
            referencedColumns: ["id"]
          },
        ]
      }
      kits: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          event_id: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          event_id: string
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          event_id?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "kits_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      pickup_locations: {
        Row: {
          address: string | null
          created_at: string
          date: string | null
          end_time: string | null
          event_id: string
          id: string
          name: string
          start_time: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          date?: string | null
          end_time?: string | null
          event_id: string
          id?: string
          name: string
          start_time?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          date?: string | null
          end_time?: string | null
          event_id?: string
          id?: string
          name?: string
          start_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pickup_locations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          cpf: string | null
          created_at: string
          email: string
          id: string
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          cpf?: string | null
          created_at?: string
          email?: string
          id: string
          name?: string
          phone?: string | null
        }
        Update: {
          cpf?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      team_invites: {
        Row: {
          accepted_user_id: string | null
          can_cancel_deliveries: boolean
          can_import_athletes: boolean
          code_hash: string
          cpf: string
          created_at: string
          event_id: string
          expires_at: string
          id: string
          invited_by: string
          name: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_user_id?: string | null
          can_cancel_deliveries?: boolean
          can_import_athletes?: boolean
          code_hash: string
          cpf: string
          created_at?: string
          event_id: string
          expires_at?: string
          id?: string
          invited_by: string
          name: string
          role: Database["public"]["Enums"]["app_role"]
          status?: string
          updated_at?: string
        }
        Update: {
          accepted_user_id?: string | null
          can_cancel_deliveries?: boolean
          can_import_athletes?: boolean
          code_hash?: string
          cpf?: string
          created_at?: string
          event_id?: string
          expires_at?: string
          id?: string
          invited_by?: string
          name?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_invites_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      team_password_resets: {
        Row: {
          code_hash: string
          cpf: string
          created_at: string
          event_id: string
          expires_at: string
          id: string
          requested_by: string
          status: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          cpf: string
          created_at?: string
          event_id: string
          expires_at?: string
          id?: string
          requested_by: string
          status?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          code_hash?: string
          cpf?: string
          created_at?: string
          event_id?: string
          expires_at?: string
          id?: string
          requested_by?: string
          status?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_password_resets_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      third_party_authorizations: {
        Row: {
          athlete_id: string
          cpf: string
          created_at: string
          event_id: string
          id: string
          name: string
          phone: string | null
          qr_code: string
          status: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          cpf: string
          created_at?: string
          event_id: string
          id?: string
          name: string
          phone?: string | null
          qr_code?: string
          status?: string
        }
        Update: {
          athlete_id?: string
          cpf?: string
          created_at?: string
          event_id?: string
          id?: string
          name?: string
          phone?: string | null
          qr_code?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "third_party_authorizations_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athletes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "third_party_authorizations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_cancel_delivery: { Args: { _event_id: string }; Returns: boolean }
      can_edit_athletes: { Args: { _event_id: string }; Returns: boolean }
      can_import_athletes: { Args: { _event_id: string }; Returns: boolean }
      can_manage_event: { Args: { _event_id: string }; Returns: boolean }
      confirm_public_online_checkin: {
        Args: { _athlete_id: string; _doc: string }
        Returns: string
      }
      create_athlete_manually: {
        Args: { _athlete: Json; _event_id: string }
        Returns: string
      }
      create_team_invite: {
        Args: {
          _cpf: string
          _event_id: string
          _name: string
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: {
          activation_code: string
          invite_expires_at: string
          invite_id: string
        }[]
      }
      create_team_invite_with_access_permissions: {
        Args: {
          _can_cancel_deliveries?: boolean
          _can_import_athletes?: boolean
          _cpf: string
          _event_id: string
          _name: string
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: {
          activation_code: string
          invite_expires_at: string
          invite_id: string
        }[]
      }
      create_team_invite_with_permissions: {
        Args: {
          _can_cancel_deliveries?: boolean
          _cpf: string
          _event_id: string
          _name: string
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: {
          activation_code: string
          invite_expires_at: string
          invite_id: string
        }[]
      }
      get_open_athlete_correction: {
        Args: { _athlete_id: string; _event_id: string }
        Returns: {
          created_at: string
          observation: string
          request_id: string
          requested_by_name: string
        }[]
      }
      has_event_access: { Args: { _event_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_valid_cpf: { Args: { _cpf: string }; Returns: boolean }
      list_team_invites: {
        Args: { _event_id: string }
        Returns: {
          cpf: string
          created_at: string
          expires_at: string
          id: string
          name: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
        }[]
      }
      list_team_invites_with_access_permissions: {
        Args: { _event_id: string }
        Returns: {
          can_cancel_deliveries: boolean
          can_import_athletes: boolean
          cpf: string
          created_at: string
          expires_at: string
          id: string
          name: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
        }[]
      }
      list_team_invites_with_permissions: {
        Args: { _event_id: string }
        Returns: {
          can_cancel_deliveries: boolean
          cpf: string
          created_at: string
          expires_at: string
          id: string
          name: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
        }[]
      }
      public_kit_lookup: {
        Args: { _doc: string; _slug: string }
        Returns: {
          athlete_id: string
          bib_number: string
          birth_date: string
          category: string
          city: string
          custom_labels: string[]
          custom_values: string[]
          delivered_at: string
          event_address: string
          event_city: string
          event_date: string
          event_name: string
          event_state: string
          event_time: string
          gender: string
          kit_status: Database["public"]["Enums"]["kit_status"]
          kit_type: string
          modality: string
          name: string
          payment_status: string
          pickup_address: string
          pickup_city: string
          pickup_info: string
          pickup_maps_url: string
          qr_payload: string
          shirt_size: string
          start_location: string
        }[]
      }
      public_kit_lookup_all: {
        Args: { _doc: string }
        Returns: {
          athlete_id: string
          bib_number: string
          birth_date: string
          category: string
          city: string
          custom_labels: string[]
          custom_values: string[]
          delivered_at: string
          delivered_by_name: string
          delivery_type: string
          event_address: string
          event_city: string
          event_date: string
          event_id: string
          event_name: string
          event_slug: string
          event_state: string
          event_time: string
          gender: string
          kit_status: Database["public"]["Enums"]["kit_status"]
          kit_type: string
          modality: string
          name: string
          payment_status: string
          pickup_address: string
          pickup_city: string
          pickup_info: string
          pickup_maps_url: string
          qr_payload: string
          shirt_size: string
          start_location: string
          third_party_name: string
        }[]
      }
      public_online_checkin_status_all: {
        Args: { _doc: string }
        Returns: {
          athlete_id: string
          online_checkin_at: string
        }[]
      }
      resolve_athlete_correction: {
        Args: { _changes: Json; _note?: string; _request_id: string }
        Returns: undefined
      }
      revoke_team_invite: { Args: { _invite_id: string }; Returns: boolean }
      set_attendant_cancel_permission: {
        Args: { _allowed: boolean; _member_id: string }
        Returns: boolean
      }
      set_organizer_import_permission: {
        Args: { _allowed: boolean; _member_id: string }
        Returns: boolean
      }
      shares_managed_event: { Args: { _user_id: string }; Returns: boolean }
      submit_athlete_correction: {
        Args: { _athlete_id: string; _event_id: string; _observation: string }
        Returns: {
          appended: boolean
          observation: string
          request_id: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "organizer" | "attendant"
      delivery_status: "active" | "cancelled"
      delivery_type: "athlete" | "third_party"
      event_status:
        | "planning"
        | "registrations_open"
        | "registrations_closed"
        | "kit_delivery"
        | "completed"
        | "closed"
      kit_status: "pending" | "delivered" | "third_party" | "blocked"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "organizer", "attendant"],
      delivery_status: ["active", "cancelled"],
      delivery_type: ["athlete", "third_party"],
      event_status: [
        "planning",
        "registrations_open",
        "registrations_closed",
        "kit_delivery",
        "completed",
        "closed",
      ],
      kit_status: ["pending", "delivered", "third_party", "blocked"],
    },
  },
} as const
