import { GraphQLClient } from 'graphql-request';

const endpoint = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'http://localhost/phim-top/graphql';

export const client = new GraphQLClient(endpoint, {
  headers: {
    // Add any necessary headers here, e.g., for authentication if needed
  },
});

export const fetcher = async (query: string, variables?: any, options: RequestInit = {}) => {
  try {
    // Sử dụng fetch thuần để tận dụng Next.js Fetch Cache
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body: JSON.stringify({ query, variables }),
      next: {
        revalidate: 3600, // Mặc định revalidate sau 1 tiếng
        ...options.next,
      },
      ...options,
    });

    const json = await response.json();

    if (json.errors) {
      console.error('GraphQL Errors:', json.errors);
      throw new Error(json.errors[0].message);
    }

    return json.data;
  } catch (error: any) {
    console.error('GraphQL Request Error:', {
      query: query.substring(0, 500) + '...',
      variables,
      error: error.message,
    });
    throw error;
  }
};

