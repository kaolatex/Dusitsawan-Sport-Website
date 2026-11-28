import { NextResponse } from 'next/server';
import {
  fetchSports,
  fetchMatches,
  fetchNews,
  fetchGallery,
  fetchStaff,
  fetchAthletes,
  fetchMedals,
} from '@/lib/supabase/services';
import {
  isDemoMode,
  MOCK_ATHLETES,
  MOCK_GALLERY,
  MOCK_MATCHES,
  MOCK_MEDALS,
  MOCK_NEWS,
  MOCK_SPORTS,
  MOCK_STAFF,
} from '@/lib/mock-data';

export const revalidate = 60; // Cache data for 60 seconds globally

function getMockByType(type: string | null) {
  switch (type) {
    case 'sports':
      return MOCK_SPORTS;
    case 'matches':
      return MOCK_MATCHES;
    case 'news':
      return MOCK_NEWS;
    case 'gallery':
      return MOCK_GALLERY;
    case 'staff':
      return MOCK_STAFF;
    case 'athletes':
      return MOCK_ATHLETES;
    case 'medals':
      return MOCK_MEDALS;
    default:
      return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  const mockData = getMockByType(type);
  if (mockData === null) {
    return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 });
  }

  if (isDemoMode()) {
    return NextResponse.json(mockData);
  }

  try {
    let data;
    switch (type) {
      case 'sports':
        data = await fetchSports();
        break;
      case 'matches':
        data = await fetchMatches();
        break;
      case 'news':
        data = await fetchNews();
        break;
      case 'gallery':
        data = await fetchGallery();
        break;
      case 'staff':
        data = await fetchStaff();
        break;
      case 'athletes':
        data = await fetchAthletes();
        break;
      case 'medals':
        data = await fetchMedals();
        break;
    }

    return NextResponse.json(data);
  } catch (error) {
    console.warn(`Supabase unavailable for ${type}, falling back to Portfolio Demo Mock Data:`, error);
    return NextResponse.json(mockData);
  }
}
