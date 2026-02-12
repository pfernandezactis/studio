import { mockForms, type Form, mockFormDetails } from "@/lib/mock-data";

const FORM_IDS_KEY = "form-ids";

/**
 * Ensures mock data is seeded into localStorage using an efficient index.
 * It checks for an index key (`FORM_IDS_KEY`). If not present, it populates
 * localStorage with mock forms and creates the index.
 */
export function initializeFormData() {
  if (typeof window === 'undefined') return;

  const isSeeded = localStorage.getItem(FORM_IDS_KEY);
  if (!isSeeded) {
    const formIds = mockForms.map(form => form.id);
    
    mockForms.forEach((form) => {
      const details = mockFormDetails[form.id as keyof typeof mockFormDetails] ?? [];
      const dataToStore = {
        ...form,
        questions: details,
      };
      localStorage.setItem(`form-data-${form.id}`, JSON.stringify(dataToStore));
    });
    
    localStorage.setItem(FORM_IDS_KEY, JSON.stringify(formIds));
  }
}

/**
 * Loads all forms efficiently from localStorage using an index.
 * @returns An array of Form objects sorted by creation date.
 */
export function loadFormsFromStorage(): Form[] {
    if (typeof window === 'undefined') return [];
    
    const formIdsString = localStorage.getItem(FORM_IDS_KEY);
    if (!formIdsString) return [];

    const formIds: string[] = JSON.parse(formIdsString);
    const allForms: Form[] = [];

    for (const id of formIds) {
        const formString = localStorage.getItem(`form-data-${id}`);
        if (formString) {
            try {
                const savedData = JSON.parse(formString);
                // Basic validation to ensure it's a form object
                if (
                    savedData.id &&
                    savedData.title &&
                    savedData.createdAt &&
                    savedData.status
                ) {
                    allForms.push(savedData);
                }
            } catch (e) {
                console.error(`Failed to parse form data for id ${id}`, e);
            }
        }
    }
    // Sort forms by creation date, newest first.
    return allForms.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
