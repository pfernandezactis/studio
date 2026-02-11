import { mockForms, type Form, mockFormDetails } from "@/lib/mock-data";

const SEED_KEY = "forms_seeded";

/**
 * Ensures mock data is seeded into localStorage, but only once.
 * It checks for a flag (SEED_KEY), and if it's not present,
 * it populates localStorage with the initial mock forms and sets the flag.
 */
export function initializeFormData() {
  if (typeof window === 'undefined') return;

  const isSeeded = localStorage.getItem(SEED_KEY);
  if (!isSeeded) {
    mockForms.forEach((form) => {
      const details = mockFormDetails[form.id as keyof typeof mockFormDetails] ?? [];
      const dataToStore = {
        ...form,
        questions: details,
      };
      localStorage.setItem(`form-data-${form.id}`, JSON.stringify(dataToStore));
    });
    localStorage.setItem(SEED_KEY, "true");
  }
}

/**
 * Loads all forms directly from localStorage. This is now the single source of truth
 * for the forms displayed on the dashboard.
 * @returns An array of Form objects sorted by creation date.
 */
export function loadFormsFromStorage(): Form[] {
    if (typeof window === 'undefined') return [];
    
    const allForms: Form[] = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith("form-data-")) {
            try {
                const savedData = JSON.parse(localStorage.getItem(key)!);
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
                console.error("Failed to parse form data from localStorage", e);
            }
        }
    }
    // Sort forms by creation date, newest first.
    return allForms.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
