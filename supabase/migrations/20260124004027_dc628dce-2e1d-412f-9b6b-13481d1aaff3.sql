-- Create storage bucket for artwork images
INSERT INTO storage.buckets (id, name, public)
VALUES ('artwork', 'artwork', true);

-- Create RLS policies for artwork bucket
CREATE POLICY "Artwork images are publicly accessible"
ON storage.objects
FOR SELECT
USING (bucket_id = 'artwork');

-- Allow authenticated users to upload artwork images
CREATE POLICY "Authenticated users can upload artwork"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'artwork');

-- Allow authenticated users to update their uploads
CREATE POLICY "Authenticated users can update artwork"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'artwork');

-- Allow authenticated users to delete artwork
CREATE POLICY "Authenticated users can delete artwork"
ON storage.objects
FOR DELETE
USING (bucket_id = 'artwork');