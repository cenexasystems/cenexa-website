-- Add the two user-supplied Instagram Reels to their requested placements.
-- Re-running this migration does not create duplicate reel or placement rows.
DO $$
DECLARE
  homepage_reel_id UUID;
  digital_marketing_reel_id UUID;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('cenexa-instagram-reel-DZZsBWFP5GE'));
  SELECT id
    INTO homepage_reel_id
    FROM public.instagram_reels
   WHERE shortcode = 'DZZsBWFP5GE'
   ORDER BY created_at, id
   LIMIT 1;

  IF homepage_reel_id IS NULL THEN
    INSERT INTO public.instagram_reels (
      reel_url, shortcode, title, display_order, enabled, status
    )
    VALUES (
      'https://www.instagram.com/reel/DZZsBWFP5GE/',
      'DZZsBWFP5GE',
      'Cenexa Systems Reel 4',
      (SELECT COALESCE(MAX(display_order), 0) + 1 FROM public.instagram_reels),
      TRUE,
      'PUBLISHED'
    )
    RETURNING id INTO homepage_reel_id;
  ELSE
    UPDATE public.instagram_reels
       SET reel_url = 'https://www.instagram.com/reel/DZZsBWFP5GE/',
           title = COALESCE(NULLIF(title, ''), 'Cenexa Systems Reel 4'),
           enabled = TRUE,
           status = 'PUBLISHED',
           updated_at = NOW()
     WHERE id = homepage_reel_id;
  END IF;

  INSERT INTO public.instagram_reel_placements (reel_id, placement, display_order)
  SELECT homepage_reel_id, 'HOMEPAGE', COALESCE(MAX(display_order), 0) + 1
    FROM public.instagram_reel_placements
   WHERE placement = 'HOMEPAGE'
  ON CONFLICT (reel_id, placement) DO NOTHING;

  PERFORM pg_advisory_xact_lock(hashtext('cenexa-instagram-reel-DhaTz4QSODj'));
  SELECT id
    INTO digital_marketing_reel_id
    FROM public.instagram_reels
   WHERE shortcode = 'DhaTz4QSODj'
   ORDER BY created_at, id
   LIMIT 1;

  IF digital_marketing_reel_id IS NULL THEN
    INSERT INTO public.instagram_reels (
      reel_url, shortcode, title, display_order, enabled, status
    )
    VALUES (
      'https://www.instagram.com/reel/DhaTz4QSODj/',
      'DhaTz4QSODj',
      'Digital Marketing Reel 4',
      (SELECT COALESCE(MAX(display_order), 0) + 1 FROM public.instagram_reels),
      TRUE,
      'PUBLISHED'
    )
    RETURNING id INTO digital_marketing_reel_id;
  ELSE
    UPDATE public.instagram_reels
       SET reel_url = 'https://www.instagram.com/reel/DhaTz4QSODj/',
           title = COALESCE(NULLIF(title, ''), 'Digital Marketing Reel 4'),
           enabled = TRUE,
           status = 'PUBLISHED',
           updated_at = NOW()
     WHERE id = digital_marketing_reel_id;
  END IF;

  INSERT INTO public.instagram_reel_placements (reel_id, placement, display_order)
  SELECT digital_marketing_reel_id, 'DIGITAL_MARKETING', COALESCE(MAX(display_order), 0) + 1
    FROM public.instagram_reel_placements
   WHERE placement = 'DIGITAL_MARKETING'
  ON CONFLICT (reel_id, placement) DO NOTHING;
END;
$$;
