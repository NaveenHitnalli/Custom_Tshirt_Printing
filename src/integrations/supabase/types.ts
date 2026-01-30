// export type Json =
//   | string
//   | number
//   | boolean
//   | null
//   | { [key: string]: Json | undefined }
//   | Json[];

// // Main Database type
// export interface Database  {
//   __InternalSupabase: {
//     PostgrestVersion: "13.0.5";
//   };
//   public: {
//     Tables: {
//       contact_messages: {
//         Row: {
//           id: string; // UUID
//           name: string;
//           email: string;
//           subject: string | null;
//           message: string;
//           status: 'unread' | 'read' | 'replied' | null;
//           created_at: string; // timestamp with time zone
//         };
//         Insert: {
//           name: string;
//           email: string;
//           subject?: string | null;
//           message: string;
//           status?:  'read' | 'replied';
//           created_at?: string;
//         };
//         Update: {
//           name?: string;
//           email?: string;
//           subject?: string | null;
//           message?: string;
//           status?:  'read' | 'replied';
//           created_at?: string;
//         };
//       };
//     };

//     Views: {  };
//     Functions: { };
//     Enums: {};
//     CompositeTypes: {  };
//   };
// };

// // Helper types
// type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;
// type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

// export type Tables<
//   DefaultSchemaTableNameOrOptions extends
//     | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
//     | { schema: keyof DatabaseWithoutInternals },
//   TableName extends DefaultSchemaTableNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals;
//   }
//     ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
//         DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
//     : never = never
// > = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
//   ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
//       DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
//       Row: infer R;
//     }
//     ? R
//     : never
//   : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
//         DefaultSchema["Views"])
//   ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
//       Row: infer R;
//     }
//     ? R
//     : never
//   : never;

// export type TablesInsert<
//   DefaultSchemaTableNameOrOptions extends
//     | keyof DefaultSchema["Tables"]
//     | { schema: keyof DatabaseWithoutInternals },
//   TableName extends DefaultSchemaTableNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals;
//   }
//     ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
//     : never = never
// > = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
//   ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
//       Insert: infer I;
//     }
//     ? I
//     : never
//   : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
//   ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Insert: infer I }
//     ? I
//     : never
//   : never;

// export type TablesUpdate<
//   DefaultSchemaTableNameOrOptions extends
//     | keyof DefaultSchema["Tables"]
//     | { schema: keyof DatabaseWithoutInternals },
//   TableName extends DefaultSchemaTableNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals;
//   }
//     ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
//     : never = never
// > = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
//   ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
//       Update: infer U;
//     }
//     ? U
//     : never
//   : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
//   ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Update: infer U }
//     ? U
//     : never
//   : never;

// export type Enums<
//   DefaultSchemaEnumNameOrOptions extends
//     | keyof DefaultSchema["Enums"]
//     | { schema: keyof DatabaseWithoutInternals },
//   EnumName extends DefaultSchemaEnumNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals;
//   }
//     ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
//     : never = never
// > = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
//   ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
//   : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
//   ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
//   : never;

// export type CompositeTypes<
//   PublicCompositeTypeNameOrOptions extends
//     | keyof DefaultSchema["CompositeTypes"]
//     | { schema: keyof DatabaseWithoutInternals },
//   CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals;
//   }
//     ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
//     : never = never
// > = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
//   ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
//   : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
//   ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
//   : never;

// export const Constants = {
//   public: {
//     Enums: {},
//   },
// } as const;





export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// Main Database type
export interface Database {
  __InternalSupabase: {
    PostgrestVersion: "13.0.5";
  };
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          description: string;
          price_inr: number;
          category: string;
          sizes: string[];
          images: string[];
          stock: number;
          rating?: number;
          reviews_count?: number;
          is_featured?: boolean;
          is_new?: boolean;
          created_at?: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          price_inr: number;
          category: string;
          sizes: string[];
          images: string[];
          stock: number;
          rating?: number;
          reviews_count?: number;
          is_featured?: boolean;
          is_new?: boolean;
          created_at?: string;
        };
        Update: {
          name?: string;
          description?: string;
          price_inr?: number;
          category?: string;
          sizes?: string[];
          images?: string[];
          stock?: number;
          rating?: number;
          reviews_count?: number;
          is_featured?: boolean;
          is_new?: boolean;
          created_at?: string;
        };
      };

      orders: {
        Row: {
          id: string;
          user_id: string;
          order_number: string;
          total_amount: number;
          subtotal: number;
          shipping_cost: number;
          tax_amount: number;
          status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
          payment_id: string | null;
          payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
          shipping_address: Json;
          created_at: string;
          updated_at?: string;
        };
        Insert: {
          user_id: string;
          order_number: string;
          total_amount: number;
          subtotal: number;
          shipping_cost?: number;
          tax_amount?: number;
          status?: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
          payment_id?: string | null;
          payment_status?: 'pending' | 'completed' | 'failed' | 'refunded';
          shipping_address: Json;
          created_at?: string;
        };
        Update: {
          total_amount?: number;
          subtotal?: number;
          shipping_cost?: number;
          tax_amount?: number;
          status?: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
          payment_id?: string | null;
          payment_status?: 'pending' | 'completed' | 'failed' | 'refunded';
          shipping_address?: Json;
          updated_at?: string;
        };
      };

      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          product_name: string;
          size: string;
          color?: string;
          quantity: number;
          unit_price: number;
          total_price: number;
          created_at?: string;
        };
        Insert: {
          order_id: string;
          product_id: string;
          product_name: string;
          size: string;
          color?: string;
          quantity: number;
          unit_price: number;
          total_price: number;
          created_at?: string;
        };
        Update: {
          size?: string;
          color?: string;
          quantity?: number;
          unit_price?: number;
          total_price?: number;
          created_at?: string;
        };
      };

      cart_items: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          size: string;
          quantity: number;
          created_at?: string;
        };
        Insert: {
          user_id: string;
          product_id: string;
          size: string;
          quantity: number;
          created_at?: string;
        };
        Update: {
          size?: string;
          quantity?: number;
        };
      };

      wishlist_items: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          created_at?: string;
        };
        Insert: {
          user_id: string;
          product_id: string;
          created_at?: string;
        };
        Update: {
          product_id?: string;
        };
      };

      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject?: string;
          message: string;
          status?: 'unread' | 'read' | 'replied' | null;
          created_at: string;
        };
        Insert: {
          name: string;
          email: string;
          subject?: string;
          message: string;
          status?: 'read' | 'replied';
          created_at?: string;
        };
        Update: {
          name?: string;
          email?: string;
          subject?: string;
          message?: string;
          status?: 'read' | 'replied';
          created_at?: string;
        };
      };
    };
order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string | null
          product_name: string
          size: string
          color: string
          quantity: number
          unit_price: number
          total_price: number
          created_at: string | null
        }
        Insert: {
          id?: string
          order_id: string
          product_id?: string | null
          product_name: string
          size?: string
          color?: string
          quantity?: number
          unit_price?: number
          total_price?: number
          created_at?: string | null
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string | null
          product_name?: string
          size?: string
          color?: string
          quantity?: number
          unit_price?: number
          total_price?: number
          created_at?: string | null
        }
      }
    
  


    Views: {};
    Functions: {};
    Enums: {};
    CompositeTypes: {};
  };
};

// Helper types
type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;
type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R;
    }
    ? R
    : never
  : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Insert: infer I }
    ? I
    : never
  : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Update: infer U }
    ? U
    : never
  : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
