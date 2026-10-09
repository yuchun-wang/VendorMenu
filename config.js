// 網站設定檔。
// 留空 = 示範模式（資料只存在各自手機的瀏覽器裡，不會同步）。
// 填入 Supabase 專案的網址與 anon key 後，才會啟用共用資料庫與老闆登入。
// anon key 是「可公開」的金鑰（真正的權限由資料庫規則控制）；請絕對不要貼 service_role 金鑰。
window.STALL_CONFIG = {
  supabaseUrl: 'https://swidnrghkypjejgogvkx.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3aWRucmdoa3lwamVqZ29ndmt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE1MTcyMzUsImV4cCI6MjEwNzA5MzIzNX0.A6o30220miS2hNlRyIPC9QUa-8_RcclT2GzgJZfh2sQ'
};
