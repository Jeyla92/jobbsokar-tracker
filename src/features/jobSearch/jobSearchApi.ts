import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface JobAd {
  id: string;
  headline?: string;
  employer?: { name?: string };
  workplace_address?: { municipality?: string; region?: string };
  webpage_url?: string;
  application_deadline?: string;
  publication_date?: string;
}

export interface JobSearchResponse {
  total?: { value?: number };
  hits: JobAd[];
}

export const jobSearchApi = createApi({
  reducerPath: 'jobSearchApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jobsearch.api.jobtechdev.se/' }),
  endpoints: (builder) => ({
    searchJobs: builder.query<JobSearchResponse, string>({
      query: (q) => ({ url: 'search', params: { q, limit: 10 } }),
      transformResponse: (raw: Partial<JobSearchResponse>) => ({ total: raw.total, hits: raw.hits ?? [] }),
    }),
  }),
});

export const { useSearchJobsQuery } = jobSearchApi;