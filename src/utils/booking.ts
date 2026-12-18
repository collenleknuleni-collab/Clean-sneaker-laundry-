import {
  ADDON_SERVICES,
  CLEANING_PACKAGES,
  OTHER_ITEMS,
  RESTORATION_SERVICES,
  type AddOnId,
  type OtherItemId,
  type PackageId,
  type RestorationId,
} from '../data/sneakerCareData';

export type EnquiryType = 'cleaning-enquiry' | 'restoration-inspection';

export interface SelectedQuoteItem {
  id: string;
  category: 'Package' | 'Restoration' | 'Add-On' | 'Other Item';
  name: string;
  price: number;
}

export interface QuoteSelectionState {
  packageId: PackageId | '';
  restorationIds: RestorationId[];
  addOnIds: AddOnId[];
  otherItemIds: OtherItemId[];
}

export interface BookingFormInput {
  enquiryType: EnquiryType;
  customerName: string;
  contactNumber: string;
  sneakerDetails: string;
  notes: string;
}

export interface BookingFormErrors {
  customerName?: string;
  contactNumber?: string;
  sneakerDetails?: string;
  selection?: string;
}

export interface ValidationResult<E> {
  isValid: boolean;
  errors: E;
}

export function isValidPhoneFormat(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (!/^[+\d\s\-()]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function formatRand(amount: number): string {
  return `R${Math.round(amount)}`;
}

export function buildSelectedQuoteItems(
  selection: QuoteSelectionState
): SelectedQuoteItem[] {
  const items: SelectedQuoteItem[] = [];

  if (selection.packageId) {
    const pkg = CLEANING_PACKAGES.find((p) => p.id === selection.packageId);
    if (pkg) {
      items.push({
        id: pkg.id,
        category: 'Package',
        name: pkg.name,
        price: pkg.price,
      });
    }
  }

  for (const id of selection.restorationIds) {
    const item = RESTORATION_SERVICES.find((r) => r.id === id);
    if (item) {
      items.push({
        id: item.id,
        category: 'Restoration',
        name: item.name,
        price: item.price,
      });
    }
  }

  for (const id of selection.addOnIds) {
    const item = ADDON_SERVICES.find((a) => a.id === id);
    if (item) {
      items.push({
        id: item.id,
        category: 'Add-On',
        name: item.name,
        price: item.price,
      });
    }
  }

  for (const id of selection.otherItemIds) {
    const item = OTHER_ITEMS.find((o) => o.id === id);
    if (item) {
      items.push({
        id: item.id,
        category: 'Other Item',
        name: item.name,
        price: item.price,
      });
    }
  }

  return items;
}

export function calculateEstimatedTotal(items: SelectedQuoteItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

export function toggleSelectionId<T extends string>(list: T[], id: T): T[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function validateBookingSubmission(
  input: BookingFormInput,
  selectedItems: SelectedQuoteItem[]
): ValidationResult<BookingFormErrors> {
  const errors: BookingFormErrors = {};

  if (input.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your name (at least 2 characters).';
  }

  if (!isValidPhoneFormat(input.contactNumber)) {
    errors.contactNumber = 'Please enter a valid WhatsApp or phone number (7–15 digits).';
  }

  if (input.sneakerDetails.trim().length < 2) {
    errors.sneakerDetails = 'Please describe your sneakers or item (brand, colour, or condition).';
  }

  if (input.enquiryType === 'cleaning-enquiry' && selectedItems.length === 0) {
    errors.selection = 'Please select at least one package, service, or item for your cleaning enquiry.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildEnquirySummaryText(
  input: BookingFormInput,
  selectedItems: SelectedQuoteItem[]
): string {
  const total = calculateEstimatedTotal(selectedItems);
  const typeLabel =
    input.enquiryType === 'restoration-inspection'
      ? 'Restoration Inspection Request'
      : 'Cleaning Enquiry';

  const lines = [
    `CLEAN SNEAKER LAUNDRY – ${typeLabel}`,
    `Name: ${input.customerName.trim()}`,
    `Contact Number: ${input.contactNumber.trim()}`,
    `Sneakers / Item: ${input.sneakerDetails.trim()}`,
  ];

  if (selectedItems.length > 0) {
    lines.push('Selected Services:');
    for (const item of selectedItems) {
      lines.push(`• ${item.name} (${formatRand(item.price)})`);
    }
    lines.push(`Estimated Guide Total: ${formatRand(total)}`);
  } else {
    lines.push('Selected Services: Inspection requested for quote');
  }

  if (input.notes.trim()) {
    lines.push(`Notes: ${input.notes.trim()}`);
  }

  lines.push('Prices may vary based on shoe condition. All items quoted after inspection.');
  return lines.join('\n');
}

export function clampComparisonPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(95, Math.max(5, Math.round(value)));
}
