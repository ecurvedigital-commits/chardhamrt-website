import { createContext, useContext } from 'react';

/*
 * Page-level actions that buttons deep inside a page's sections can trigger:
 *   openBooking(event, packageName)  — open the page's booking/enquiry popup
 *   openGallery(src, alt)            — open the page's photo lightbox
 * Each page that has a popup provides its own implementation.
 */
const PageActionsContext = createContext({
  openBooking: () => {},
  openGallery: () => {},
});

export const PageActionsProvider = PageActionsContext.Provider;

export function usePageActions() {
  return useContext(PageActionsContext);
}
