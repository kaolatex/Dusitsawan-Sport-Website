import { getSupabase } from './client';
import { assembleSports, mapGallery, mapMatch, mapMedal, mapNews } from './mappers';
import type { TablesInsert, TablesUpdate } from './database.types';
import type { GalleryImage, MatchSchedule, NewsItem, SportCategory, TeamScore } from '@/types';
import {
  isDemoMode,
  getMockSports,
  upsertMockSport,
  updateMockSport,
  deleteMockSport,
  updateMockSportsOrder,
  getMockSubcategories,
  upsertMockSubcategory,
  deleteMockSubcategory,
  updateMockSubcategoriesOrder,
  getMockMatches,
  upsertMockMatch,
  updateMockMatch,
  deleteMockMatch,
  getMockNews,
  upsertMockNews,
  updateMockNews,
  deleteMockNews,
  getMockGallery,
  upsertMockGallery,
  updateMockGallery,
  deleteMockGallery,
  getMockAthletes,
  upsertMockAthlete,
  updateMockAthlete,
  deleteMockAthlete,
  getMockMedals,
  upsertMockMedal,
  deleteMockMedal,
  getMockStaff,
  upsertMockStaff,
  updateMockStaff,
  deleteMockStaff,
  updateMockStaffOrder,
  getMockCheerMessages,
  addMockCheerMessage,
  updateMockCheerStatus,
  updateMockCheerStatuses,
  updateMockCheerWall,
  deleteMockCheerMessage,
  deleteMockCheerMessages,
  getMockSiteSettings,
  upsertMockSiteSettings,
  getMockPageViews,
  incrementMockPageView,
  getMockPhotoWall,
  addMockPhotoWallPost,
  updateMockPhotoWallStatus,
  likeMockPhoto,
  deleteMockPhotoWallPost,
} from '@/lib/mock-data';

function extractErrorObject(error: any): Record<string, any> {
  if (!error) return {};
  if (typeof error === 'string') return { message: error };
  if (typeof error !== 'object') return { message: String(error) };

  const result: Record<string, any> = {};

  if (error.message) result.message = error.message;
  if (error.code) result.code = error.code;
  if (error.details) result.details = error.details;
  if (error.hint) result.hint = error.hint;
  if (error.status) result.status = error.status;
  if (error.statusText) result.statusText = error.statusText;

  let obj = error;
  while (obj && obj !== Object.prototype) {
    for (const key of Object.getOwnPropertyNames(obj)) {
      if (result[key] === undefined && typeof obj[key] !== 'function') {
        const val = obj[key];
        if (val !== undefined && val !== null) {
          result[key] = val;
        }
      }
    }
    obj = Object.getPrototypeOf(obj);
  }

  return result;
}

function handleDbError(error: any) {
  if (!error) return;

  const extracted = extractErrorObject(error);

  if (!extracted.message && !extracted.code && !extracted.details && !extracted.hint) {
    return;
  }

  console.error('DB Error Details:', JSON.stringify(extracted, null, 2));
  console.error('Raw Error Object:', JSON.stringify(error, null, 2) || error);

  const rawMsg =
    extracted.message ||
    extracted.details ||
    extracted.hint ||
    (extracted.code ? `Database Error (Code: ${extracted.code})` : null);

  if (rawMsg) {
    throw new Error(rawMsg);
  }
}

export async function fetchSports(): Promise<SportCategory[]> {
  if (isDemoMode()) return getMockSports();
  try {
    const supabase = getSupabase();
    const [sportsRes, subsRes, athletesRes] = await Promise.all([
      supabase.from('sports').select('*').order('sort_order'),
      supabase.from('sport_subcategories').select('*').order('sort_order'),
      supabase.from('athletes').select('*'),
    ]);

    if (sportsRes.error) handleDbError(sportsRes.error);
    if (subsRes.error) handleDbError(subsRes.error);
    if (athletesRes.error) handleDbError(athletesRes.error);

    return assembleSports(sportsRes.data ?? [], subsRes.data ?? [], athletesRes.data ?? []);
  } catch (err) {
    console.warn('[Demo Fallback] fetchSports failed, using mock store:', err);
    return getMockSports();
  }
}

export async function fetchMatches(): Promise<MatchSchedule[]> {
  if (isDemoMode()) return getMockMatches();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .order('date', { ascending: false })
      .order('time', { ascending: false });

    if (error) handleDbError(error);
    return (data ?? []).map(mapMatch);
  } catch (err) {
    console.warn('[Demo Fallback] fetchMatches failed, using mock store:', err);
    return getMockMatches();
  }
}

export async function fetchNews(): Promise<NewsItem[]> {
  if (isDemoMode()) return getMockNews();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('date', { ascending: false });

    if (error) handleDbError(error);
    return (data ?? []).map(mapNews);
  } catch (err) {
    console.warn('[Demo Fallback] fetchNews failed, using mock store:', err);
    return getMockNews();
  }
}

export async function fetchGallery(): Promise<GalleryImage[]> {
  if (isDemoMode()) return getMockGallery();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('date', { ascending: false });

    if (error) handleDbError(error);
    return (data ?? []).map(mapGallery);
  } catch (err) {
    console.warn('[Demo Fallback] fetchGallery failed, using mock store:', err);
    return getMockGallery();
  }
}

export async function fetchMedals(): Promise<TeamScore[]> {
  if (isDemoMode()) return getMockMedals();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('medals')
      .select('*')
      .order('total_points', { ascending: false });

    if (error) handleDbError(error);
    return (data ?? []).map(mapMedal);
  } catch (err) {
    console.warn('[Demo Fallback] fetchMedals failed, using mock store:', err);
    return getMockMedals();
  }
}

export async function fetchAthletes() {
  if (isDemoMode()) return getMockAthletes();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.from('athletes').select('*').order('name');
    if (error) handleDbError(error);
    return data ?? [];
  } catch (err) {
    console.warn('[Demo Fallback] fetchAthletes failed, using mock store:', err);
    return getMockAthletes();
  }
}

export async function fetchSportOptions() {
  if (isDemoMode()) return getMockSports().map((s) => ({ id: s.id, name: s.name }));
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.from('sports').select('id, name').order('sort_order');
    if (error) handleDbError(error);
    return data ?? [];
  } catch {
    return getMockSports().map((s) => ({ id: s.id, name: s.name }));
  }
}

export async function fetchSubcategories(sportId?: string) {
  if (isDemoMode()) return getMockSubcategories(sportId);
  try {
    const supabase = getSupabase();
    let query = supabase.from('sport_subcategories').select('*').order('sort_order');
    if (sportId) query = query.eq('sport_id', sportId);
    const { data, error } = await query;
    if (error) handleDbError(error);
    return data ?? [];
  } catch {
    return getMockSubcategories(sportId);
  }
}

// --- Mutations ---

export async function upsertSport(payload: TablesInsert<'sports'>) {
  if (isDemoMode()) {
    upsertMockSport(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('sports').upsert(payload);
  if (error) handleDbError(error);
}

export async function updateSport(id: string, payload: TablesUpdate<'sports'>) {
  if (isDemoMode()) {
    updateMockSport(id, payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('sports').update(payload).eq('id', id);
  if (error) handleDbError(error);
}

export async function deleteSport(id: string) {
  if (isDemoMode()) {
    deleteMockSport(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('sports').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function updateSportsOrder(updates: { id: string; sort_order: number }[]) {
  if (isDemoMode()) {
    updateMockSportsOrder(updates);
    return;
  }
  const supabase = getSupabase();
  for (const u of updates) {
    await supabase.from('sports').update({ sort_order: u.sort_order }).eq('id', u.id);
  }
}

export async function upsertSubcategory(payload: TablesInsert<'sport_subcategories'>) {
  if (isDemoMode()) {
    upsertMockSubcategory(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('sport_subcategories').upsert(payload);
  if (error) handleDbError(error);
}

export async function deleteSubcategory(id: string) {
  if (isDemoMode()) {
    deleteMockSubcategory(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('sport_subcategories').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function updateSubcategoriesOrder(updates: { id: string; sort_order: number }[]) {
  if (isDemoMode()) {
    updateMockSubcategoriesOrder(updates);
    return;
  }
  const supabase = getSupabase();
  for (const u of updates) {
    await supabase.from('sport_subcategories').update({ sort_order: u.sort_order }).eq('id', u.id);
  }
}

export async function upsertMatch(payload: TablesInsert<'matches'>) {
  if (isDemoMode()) {
    upsertMockMatch(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('matches').upsert(payload).select();
  if (error) handleDbError(error);
}

export async function updateMatch(id: string, payload: TablesUpdate<'matches'>) {
  if (isDemoMode()) {
    updateMockMatch(id, payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('matches').update(payload).eq('id', id).select();
  if (error) handleDbError(error);
}

export async function deleteMatch(id: string) {
  if (isDemoMode()) {
    deleteMockMatch(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('matches').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function upsertNews(payload: TablesInsert<'news'>) {
  if (isDemoMode()) {
    upsertMockNews(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('news').upsert(payload);
  if (error) handleDbError(error);
}

export async function updateNews(id: string, payload: TablesUpdate<'news'>) {
  if (isDemoMode()) {
    updateMockNews(id, payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('news').update(payload).eq('id', id);
  if (error) handleDbError(error);
}

export async function deleteNews(id: string) {
  if (isDemoMode()) {
    deleteMockNews(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('news').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function upsertGallery(payload: TablesInsert<'gallery'>) {
  if (isDemoMode()) {
    upsertMockGallery(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('gallery').upsert(payload);
  if (error) handleDbError(error);
}

export async function updateGallery(id: string, payload: TablesUpdate<'gallery'>) {
  if (isDemoMode()) {
    updateMockGallery(id, payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('gallery').update(payload).eq('id', id);
  if (error) handleDbError(error);
}

export async function deleteGallery(id: string) {
  if (isDemoMode()) {
    deleteMockGallery(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('gallery').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function upsertAthlete(payload: TablesInsert<'athletes'>) {
  if (isDemoMode()) {
    upsertMockAthlete(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('athletes').upsert(payload);
  if (error) handleDbError(error);
}

export async function updateAthlete(id: string, payload: TablesUpdate<'athletes'>) {
  if (isDemoMode()) {
    updateMockAthlete(id, payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('athletes').update(payload).eq('id', id);
  if (error) handleDbError(error);
}

export async function deleteAthlete(id: string) {
  if (isDemoMode()) {
    deleteMockAthlete(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('athletes').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function upsertMedal(payload: TablesInsert<'medals'>) {
  if (isDemoMode()) {
    upsertMockMedal(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('medals').upsert(payload);
  if (error) handleDbError(error);
}

export async function deleteMedal(id: string) {
  if (isDemoMode()) {
    deleteMockMedal(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('medals').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function fetchStaff() {
  if (isDemoMode()) return getMockStaff();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('staff')
      .select('*')
      .order('display_order', { ascending: true })
      .order('name', { ascending: true });

    if (error) handleDbError(error);
    return data ?? [];
  } catch (err) {
    console.warn('[Demo Fallback] fetchStaff failed, using mock store:', err);
    return getMockStaff();
  }
}

export async function upsertStaff(payload: TablesInsert<'staff'>) {
  if (isDemoMode()) {
    upsertMockStaff(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('staff').upsert(payload);
  if (error) handleDbError(error);
}

export async function updateStaff(id: string, payload: TablesUpdate<'staff'>) {
  if (isDemoMode()) {
    updateMockStaff(id, payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('staff').update(payload).eq('id', id);
  if (error) handleDbError(error);
}

export async function deleteStaff(id: string) {
  if (isDemoMode()) {
    deleteMockStaff(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('staff').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function updateStaffOrder(updates: { id: string; display_order: number }[]) {
  if (isDemoMode()) {
    updateMockStaffOrder(updates);
    return;
  }
  const supabase = getSupabase();
  for (const u of updates) {
    await supabase.from('staff').update({ display_order: u.display_order }).eq('id', u.id);
  }
}

export async function fetchCheerMessages() {
  if (isDemoMode()) return getMockCheerMessages();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('cheer_wall')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) handleDbError(error);
    return data ?? [];
  } catch (err) {
    console.warn('[Demo Fallback] fetchCheerMessages failed, using mock store:', err);
    return getMockCheerMessages();
  }
}

export async function submitCheerMessage(payload: TablesInsert<'cheer_wall'>) {
  if (isDemoMode()) {
    addMockCheerMessage(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('cheer_wall').insert({
    id: `cheer-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    ...payload,
  });
  if (error) handleDbError(error);
}

export async function updateCheerStatus(id: string, status: 'approved' | 'pending' | 'flagged') {
  if (isDemoMode()) {
    updateMockCheerStatus(id, status);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('cheer_wall').update({ status }).eq('id', id);
  if (error) handleDbError(error);
}

export async function updateCheerWall(id: string, payload: TablesUpdate<'cheer_wall'>) {
  if (isDemoMode()) {
    updateMockCheerWall(id, payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('cheer_wall').update(payload).eq('id', id);
  if (error) handleDbError(error);
}

export async function deleteCheerMessage(id: string) {
  if (isDemoMode()) {
    deleteMockCheerMessage(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('cheer_wall').delete().eq('id', id);
  if (error) handleDbError(error);
}

export async function fetchSiteSettings() {
  if (isDemoMode()) return getMockSiteSettings();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.from('site_settings').select('*').limit(1).single();
    if (error && error.code !== 'PGRST116') handleDbError(error);
    return data ?? getMockSiteSettings();
  } catch (err) {
    console.warn('[Demo Fallback] fetchSiteSettings failed, using mock store:', err);
    return getMockSiteSettings();
  }
}

export async function upsertSiteSettings(payload: TablesInsert<'site_settings'>) {
  if (isDemoMode()) {
    upsertMockSiteSettings(payload);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('site_settings').upsert({ id: 'main_settings', ...payload });
  if (error) handleDbError(error);
}

export async function fetchPageViews(): Promise<number> {
  if (isDemoMode()) return getMockPageViews();
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('site_settings')
      .select('page_views')
      .eq('id', 'main_settings')
      .single();

    if (error) {
      if (error.code === 'PGRST116') return 0; // Row not found
      handleDbError(error);
    }
    return data?.page_views || 0;
  } catch {
    return getMockPageViews();
  }
}

export async function incrementPageView(): Promise<void> {
  if (isDemoMode()) {
    incrementMockPageView();
    return;
  }
  try {
    const supabase = getSupabase();
    const { error } = await supabase.rpc('increment_page_view');

    if (error && error.code !== 'PGRST202' && error.code !== '42883') {
      handleDbError(error);
    }
  } catch {
    incrementMockPageView();
  }
}

export async function updateCheerStatuses(ids: string[], status: 'approved' | 'pending' | 'flagged') {
  if (isDemoMode()) {
    updateMockCheerStatuses(ids, status);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('cheer_wall').update({ status }).in('id', ids);
  if (error) handleDbError(error);
}

export async function deleteCheerMessages(ids: string[]) {
  if (isDemoMode()) {
    deleteMockCheerMessages(ids);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.from('cheer_wall').delete().in('id', ids);
  if (error) handleDbError(error);
}

export async function fetchPhotoWall(status: 'pending' | 'approved' | 'rejected' = 'approved', limit = 50) {
  if (isDemoMode()) return getMockPhotoWall(status, limit);
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('photo_wall')
      .select('*')
      .eq('status', status)
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) handleDbError(error);
    return data ?? [];
  } catch (err) {
    console.warn('[Demo Fallback] fetchPhotoWall failed, using mock store:', err);
    return getMockPhotoWall(status, limit);
  }
}

export async function uploadPhotoToWall(file: File, uploaderName: string, caption: string) {
  if (isDemoMode()) {
    const newPost = {
      id: `pw-demo-upload-${Date.now()}`,
      image_url: URL.createObjectURL(file),
      uploader_name: uploaderName || 'ไม่ระบุนาม',
      caption: caption || '',
      status: 'pending' as const,
      likes_count: 0,
      is_pinned: false,
      created_at: new Date().toISOString(),
    };
    addMockPhotoWallPost(newPost);
    return newPost;
  }

  const supabase = getSupabase();
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
  const filePath = `wall/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('photo_wall')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) handleDbError(uploadError);

  const { data: publicUrlData } = supabase.storage
    .from('photo_wall')
    .getPublicUrl(filePath);

  const { data: insertedData, error: insertError } = await supabase
    .from('photo_wall')
    .insert({
      image_url: publicUrlData.publicUrl,
      uploader_name: uploaderName || 'ไม่ระบุนาม',
      caption: caption || '',
      status: 'pending',
    })
    .select()
    .single();

  if (insertError) handleDbError(insertError);
  return insertedData;
}

export async function updatePhotoWallStatus(ids: string[], status: 'approved' | 'rejected') {
  if (isDemoMode()) {
    updateMockPhotoWallStatus(ids, status);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase
    .from('photo_wall')
    .update({ status })
    .in('id', ids);

  if (error) handleDbError(error);
}

export async function likePhotoWallPost(id: string) {
  if (isDemoMode()) {
    likeMockPhoto(id);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.rpc('increment_photo_like', { photo_id: id });

  if (error) {
    const { data: current } = await supabase.from('photo_wall').select('likes_count').eq('id', id).single();
    if (current) {
      const { error: updateErr } = await supabase
        .from('photo_wall')
        .update({ likes_count: (current.likes_count || 0) + 1 })
        .eq('id', id);
      if (updateErr) handleDbError(updateErr);
    }
  }
}

export async function deletePhotoWallPost(ids: string[]) {
  if (isDemoMode()) {
    deleteMockPhotoWallPost(ids);
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase
    .from('photo_wall')
    .delete()
    .in('id', ids);

  if (error) handleDbError(error);
}

export async function fetchPhotoWallStatuses(ids: string[]) {
  if (!ids || ids.length === 0) return [];
  if (isDemoMode()) {
    const all = [
      ...getMockPhotoWall('approved', 200),
      ...getMockPhotoWall('pending', 200),
      ...getMockPhotoWall('rejected', 200),
    ];
    return ids
      .map((id) => {
        const found = all.find((p) => p.id === id);
        return found ? { id: found.id, status: found.status } : null;
      })
      .filter((x): x is { id: string; status: 'approved' | 'pending' | 'rejected' | 'flagged' } => x !== null);
  }
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('photo_wall')
      .select('id, status')
      .in('id', ids);

    if (error) handleDbError(error);
    return data ?? [];
  } catch {
    return ids.map((id) => ({ id, status: 'pending' as const }));
  }
}
