-- Align enquiry storage with the refreshed form, which does not collect phone numbers.
-- Subject and inquiry type are stored explicitly instead of being mixed into free-text message.
alter table public.enquiries
  alter column phone drop not null,
  add column inquiry_type text not null default 'General Inquiry'
    check (inquiry_type in (
      'General Inquiry',
      'Event Collaboration',
      'Hackathon',
      'Esports Tournament',
      'Sponsorship',
      'Workshops and Technical Events',
      'Join Our Team',
      'Other'
    )),
  add column subject text
    check (subject is null or char_length(subject) <= 160);

revoke insert on public.enquiries from anon, authenticated;
grant insert (name, email, phone, message, inquiry_type, subject)
  on public.enquiries to anon, authenticated;

-- Update editable copy while retaining the existing label and note.
update public.cms_content
set data = jsonb_set(
      jsonb_set(
        data,
        '{title}',
        '"Let''s *build something amazing.*"'::jsonb
      ),
      '{intro}',
      '"Students, gamers, developers, organizers and potential collaborators—tell us what you have in mind and let''s make it happen."'::jsonb
    ),
    updated_at = now()
where key = 'contact';
