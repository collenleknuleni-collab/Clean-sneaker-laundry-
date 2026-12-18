/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { BrandLoader } from './components/BrandLoader';
import { CleanClubSection } from './components/CleanClubSection';
import { CleaningPackagesSection } from './components/CleaningPackagesSection';
import { ContactBookingSection } from './components/ContactBookingSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { RestorationAndAddOnsSection } from './components/RestorationAndAddOnsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import {
  type AddOnId,
  type OtherItemId,
  type PackageId,
  type RestorationId,
} from './data/sneakerCareData';
import {
  buildSelectedQuoteItems,
  toggleSelectionId,
  type EnquiryType,
  type SelectedQuoteItem,
} from './utils/booking';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId | ''>('');
  const [selectedRestorationIds, setSelectedRestorationIds] = useState<RestorationId[]>([]);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<AddOnId[]>([]);
  const [selectedOtherItemIds, setSelectedOtherItemIds] = useState<OtherItemId[]>([]);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('cleaning-enquiry');
  const [prefilledNotes, setPrefilledNotes] = useState('');

  const selectedItems = useMemo(
    () =>
      buildSelectedQuoteItems({
        packageId: selectedPackageId,
        restorationIds: selectedRestorationIds,
        addOnIds: selectedAddOnIds,
        otherItemIds: selectedOtherItemIds,
      }),
    [selectedPackageId, selectedRestorationIds, selectedAddOnIds, selectedOtherItemIds]
  );

  const handleSelectPackage = (pkgId: PackageId) => {
    setSelectedPackageId((prev) => (prev === pkgId ? '' : pkgId));
    setEnquiryType('cleaning-enquiry');
  };

  const handleRemoveItem = (item: SelectedQuoteItem) => {
    if (item.category === 'Package') {
      setSelectedPackageId('');
    } else if (item.category === 'Restoration') {
      setSelectedRestorationIds((prev) => prev.filter((id) => id !== item.id));
    } else if (item.category === 'Add-On') {
      setSelectedAddOnIds((prev) => prev.filter((id) => id !== item.id));
    } else if (item.category === 'Other Item') {
      setSelectedOtherItemIds((prev) => prev.filter((id) => id !== item.id));
    }
  };

  const handleClearAll = () => {
    setSelectedPackageId('');
    setSelectedRestorationIds([]);
    setSelectedAddOnIds([]);
    setSelectedOtherItemIds([]);
  };

  const handleEnquireMembership = () => {
    setSelectedPackageId('premium-clean');
    setEnquiryType('cleaning-enquiry');
    setPrefilledNotes(
      'Interested in CLEAN CLUB monthly membership pricing and exact terms.'
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#070A12] text-white">
      <BrandLoader />
      <Navbar selectedCount={selectedItems.length} />
      <main>
        <HeroSection />
        <CleaningPackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
        <RestorationAndAddOnsSection
          selectedRestorationIds={selectedRestorationIds}
          selectedAddOnIds={selectedAddOnIds}
          selectedOtherItemIds={selectedOtherItemIds}
          onToggleRestoration={(id) =>
            setSelectedRestorationIds((prev) => toggleSelectionId(prev, id))
          }
          onToggleAddOn={(id) =>
            setSelectedAddOnIds((prev) => toggleSelectionId(prev, id))
          }
          onToggleOtherItem={(id) =>
            setSelectedOtherItemIds((prev) => toggleSelectionId(prev, id))
          }
        />
        <CleanClubSection onEnquireMembership={handleEnquireMembership} />
        <GallerySection />
        <WhyChooseSection />
        <ContactBookingSection
          selectedItems={selectedItems}
          enquiryType={enquiryType}
          prefilledNotes={prefilledNotes}
          onEnquiryTypeChange={setEnquiryType}
          onRemoveItem={handleRemoveItem}
          onClearAllItems={handleClearAll}
          onResetPackage={setSelectedPackageId}
          onResetRestorations={setSelectedRestorationIds}
          onResetAddOns={setSelectedAddOnIds}
          onResetOtherItems={setSelectedOtherItemIds}
        />
      </main>
      <Footer />
    </div>
  );
}
