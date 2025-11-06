'use client';

import { useState, useMemo } from 'react';
import { getUsers } from '@/lib/data/loadData';
import PeopleGrid from '@/components/people/PeopleGrid';
import SearchFilters from '@/components/people/SearchFilters';

export default function PeoplePage() {
  const allUsers = getUsers();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');

  // Get unique cities and industries for filters
  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(allUsers.map((u) => u.city)));
    return uniqueCities.sort();
  }, [allUsers]);

  const industries = useMemo(() => {
    const uniqueIndustries = Array.from(new Set(allUsers.map((u) => u.industry)));
    return uniqueIndustries.sort();
  }, [allUsers]);

  // Filter users based on search and filters
  const filteredUsers = useMemo(() => {
    let filtered = allUsers;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.company.toLowerCase().includes(query) ||
          user.city.toLowerCase().includes(query) ||
          user.industry.toLowerCase().includes(query)
      );
    }

    // City filter
    if (selectedCity) {
      filtered = filtered.filter((user) => user.city === selectedCity);
    }

    // Industry filter
    if (selectedIndustry) {
      filtered = filtered.filter((user) => user.industry === selectedIndustry);
    }

    return filtered;
  }, [allUsers, searchQuery, selectedCity, selectedIndustry]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Entrepreneurs</h1>
        <p className="text-gray-600">
          Browse and connect with Slovenian entrepreneurs across various industries
        </p>
      </div>

      <SearchFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        selectedIndustry={selectedIndustry}
        setSelectedIndustry={setSelectedIndustry}
        cities={cities}
        industries={industries}
        resultCount={filteredUsers.length}
      />

      <PeopleGrid users={filteredUsers} />
    </div>
  );
}
