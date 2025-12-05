export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type Database = {
    public: {
        Tables: {
            contacts: {
                Row: {
                    id: string
                    name: string
                    email: string
                    phone: string | null
                    organization: string | null
                    subject: string
                    message: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    email: string
                    phone?: string | null
                    organization?: string | null
                    subject: string
                    message: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    email?: string
                    phone?: string | null
                    organization?: string | null
                    subject?: string
                    message?: string
                    created_at?: string
                }
                Relationships: []
            }
            reservations: {
                Row: {
                    id: string
                    organization_name: string
                    website_url: string
                    industry: string
                    address: string
                    working_environment: string
                    staff_size: string
                    revenue_size: string
                    decision_maker_name: string
                    decision_maker_title: string
                    decision_maker_email: string
                    decision_maker_phone: string
                    navigator_readiness: string
                    navigator_count: string
                    navigator_departments: string[]
                    ai_relationship: string
                    tools_experimenting: string | null
                    opportunities: string | null
                    barriers: string[]
                    goals: string
                    cohort_preference: string
                    tier_preference: string
                    how_heard: string
                    additional_info: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    organization_name: string
                    website_url: string
                    industry: string
                    address: string
                    working_environment: string
                    staff_size: string
                    revenue_size: string
                    decision_maker_name: string
                    decision_maker_title: string
                    decision_maker_email: string
                    decision_maker_phone: string
                    navigator_readiness: string
                    navigator_count: string
                    navigator_departments: string[]
                    ai_relationship: string
                    tools_experimenting?: string | null
                    opportunities?: string | null
                    barriers: string[]
                    goals: string
                    cohort_preference: string
                    tier_preference: string
                    how_heard: string
                    additional_info?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    organization_name?: string
                    website_url?: string
                    industry?: string
                    address?: string
                    working_environment?: string
                    staff_size?: string
                    revenue_size?: string
                    decision_maker_name?: string
                    decision_maker_title?: string
                    decision_maker_email?: string
                    decision_maker_phone?: string
                    navigator_readiness?: string
                    navigator_count?: string
                    navigator_departments?: string[]
                    ai_relationship?: string
                    tools_experimenting?: string | null
                    opportunities?: string | null
                    barriers?: string[]
                    goals?: string
                    cohort_preference?: string
                    tier_preference?: string
                    how_heard?: string
                    additional_info?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Relationships: []
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
    PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
            Row: infer R
        }
    ? R
    : never
    : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
            Row: infer R
        }
    ? R
    : never
    : never

export type TablesInsert<
    PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Insert: infer I
    }
    ? I
    : never
    : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
    }
    ? I
    : never
    : never

export type TablesUpdate<
    PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Update: infer U
    }
    ? U
    : never
    : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
    }
    ? U
    : never
    : never

export type Enums<
    PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
    EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
    ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
    : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never
