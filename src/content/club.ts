interface Match {
  opponent: string;
  startsAt: string;
  venue: string;
}

interface Club {
  instagram?: string;
  youtube?: string;
  institutionalVideo?: string;
  teamArea?: string;
  email?: string;
  nextMatch?: Match;
}

export const club: Club = {
  instagram: 'https://www.instagram.com/donosdacapitall/',
};
