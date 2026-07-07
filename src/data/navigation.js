import { ROUTES } from '@/constants'

export const NAV_LINKS = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Our Story', path: ROUTES.OUR_STORY },
  { label: 'Menu', path: ROUTES.MENU },
  { label: 'Seafood', path: ROUTES.SIGNATURE_SEAFOOD },
  { label: 'Sadya', path: ROUTES.KERALA_SADYA },
  { label: 'Gallery', path: ROUTES.GALLERY },
  { label: 'Moments', path: ROUTES.BEST_MOMENTS },
  { label: 'Visit', path: ROUTES.VISIT_US },
  { label: 'Contact', path: ROUTES.CONTACT },
]

export const FOOTER_LINKS = {
  explore: [
    { label: 'Our Story', path: ROUTES.OUR_STORY },
    { label: 'Our Menu', path: ROUTES.MENU },
    { label: 'Signature Seafood', path: ROUTES.SIGNATURE_SEAFOOD },
    { label: 'Kerala Sadya', path: ROUTES.KERALA_SADYA },
  ],
  discover: [
    { label: 'Gallery', path: ROUTES.GALLERY },
    { label: 'Best Moments', path: ROUTES.BEST_MOMENTS },
    { label: 'Why Choose Us', path: ROUTES.WHY_CHOOSE_US },
    { label: 'Visit Us', path: ROUTES.VISIT_US },
  ],
}
