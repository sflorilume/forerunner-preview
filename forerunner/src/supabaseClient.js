import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://aoizsngavsvkoazmtrue.supabase.co' // Paste your URL here
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFvaXpzbmdhdnN2a29hem10cnVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4MTEzODgsImV4cCI6MjA3MDM4NzM4OH0.aN9HaChbzo62lj6M3umu7lZW29IR8k7w08TdtL4Hxp8' // Paste your anon key here

export const supabase = createClient(supabaseUrl, supabaseAnonKey)