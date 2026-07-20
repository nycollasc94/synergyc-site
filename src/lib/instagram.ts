// ==========================================================
// INSTAGRAM FEED — estrutura pronta para integração.
// Preencha INSTAGRAM_ACCESS_TOKEN no .env (Instagram Basic
// Display API) e os últimos posts serão exibidos no site.
// ==========================================================
export type InstaPost = { id: string; mediaUrl: string; permalink: string; caption?: string };

export async function getInstagramPosts(limit = 6): Promise<InstaPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return [];
  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=id,media_url,permalink,caption,media_type,thumbnail_url&limit=${limit}&access_token=${token}`,
      { next: { revalidate: 3600 } }
    );
    const data = await res.json();
    return (data.data || []).map((p: any) => ({
      id: p.id,
      mediaUrl: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
      permalink: p.permalink,
      caption: p.caption,
    }));
  } catch {
    return [];
  }
}
