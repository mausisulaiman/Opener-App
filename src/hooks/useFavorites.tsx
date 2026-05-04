import React, { useEffect, useState } from 'react';
interface FavoritesState {
  savedOpenings: string[];
  followedPromoters: string[];
  bookmarkedArtists: string[];
}
export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoritesState>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('opener_favorites');
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return {
      savedOpenings: [],
      followedPromoters: [],
      bookmarkedArtists: []
    };
  });
  useEffect(() => {
    localStorage.setItem('opener_favorites', JSON.stringify(favorites));
  }, [favorites]);
  const toggleSaveOpening = (openingId: string) => {
    setFavorites(prev => {
      const isSaved = prev.savedOpenings.includes(openingId);
      return {
        ...prev,
        savedOpenings: isSaved ? prev.savedOpenings.filter(id => id !== openingId) : [...prev.savedOpenings, openingId]
      };
    });
  };
  const toggleFollowPromoter = (promoterId: string) => {
    setFavorites(prev => {
      const isFollowing = prev.followedPromoters.includes(promoterId);
      return {
        ...prev,
        followedPromoters: isFollowing ? prev.followedPromoters.filter(id => id !== promoterId) : [...prev.followedPromoters, promoterId]
      };
    });
  };
  const toggleBookmarkArtist = (artistId: string) => {
    setFavorites(prev => {
      const isBookmarked = prev.bookmarkedArtists.includes(artistId);
      return {
        ...prev,
        bookmarkedArtists: isBookmarked ? prev.bookmarkedArtists.filter(id => id !== artistId) : [...prev.bookmarkedArtists, artistId]
      };
    });
  };
  const isOpeningSaved = (openingId: string) => favorites.savedOpenings.includes(openingId);
  const isPromoterFollowed = (promoterId: string) => favorites.followedPromoters.includes(promoterId);
  const isArtistBookmarked = (artistId: string) => favorites.bookmarkedArtists.includes(artistId);
  return {
    savedOpenings: favorites.savedOpenings,
    followedPromoters: favorites.followedPromoters,
    bookmarkedArtists: favorites.bookmarkedArtists,
    toggleSaveOpening,
    toggleFollowPromoter,
    toggleBookmarkArtist,
    isOpeningSaved,
    isPromoterFollowed,
    isArtistBookmarked
  };
}