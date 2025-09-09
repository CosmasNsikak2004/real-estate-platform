import React, { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { PropertySearch } from './components/PropertySearch';
import { PropertyDetail } from './components/PropertyDetail';
import { MortgageCalculator } from './components/MortgageCalculator';
import { AgentsPage } from './components/AgentsPage';
import { Footer } from './components/Footer';
import { Property, SearchFilters } from './types';
import { properties } from './data/properties';

type AppState = {
  currentPage: string;
  selectedProperty?: Property;
  searchResults?: Property[];
  searchFilters?: SearchFilters;
};

function App() {
  const [state, setState] = useState<AppState>({
    currentPage: 'home'
  });

  const handlePageChange = (page: string) => {
    setState({ ...state, currentPage: page, selectedProperty: undefined });
  };

  const handlePropertyView = (property: Property) => {
    setState({ ...state, selectedProperty: property });
  };

  const handleSearchResults = (results: Property[], filters: SearchFilters) => {
    setState({
      ...state,
      currentPage: 'search',
      searchResults: results,
      searchFilters: filters,
      selectedProperty: undefined
    });
  };

  const handleBackFromProperty = () => {
    if (state.searchResults) {
      setState({ ...state, selectedProperty: undefined });
    } else {
      setState({ ...state, currentPage: 'home', selectedProperty: undefined });
    }
  };

  const handleBackFromSearch = () => {
    setState({ ...state, currentPage: 'home', searchResults: undefined, searchFilters: undefined });
  };

  const renderCurrentPage = () => {
    if (state.selectedProperty) {
      return (
        <PropertyDetail
          property={state.selectedProperty}
          onBack={handleBackFromProperty}
        />
      );
    }

    if (state.currentPage === 'search' && state.searchResults) {
      return (
        <PropertySearch
          properties={state.searchResults}
          filters={state.searchFilters!}
          onPropertyView={handlePropertyView}
          onBack={handleBackFromSearch}
          onSearch={(filters) => handleSearchResults(state.searchResults!, filters)}
        />
      );
    }

    switch (state.currentPage) {
      case 'properties':
        return (
          <PropertySearch
            properties={properties}
            filters={{} as SearchFilters}
            onPropertyView={handlePropertyView}
            onBack={handleBackFromSearch}
            onSearch={handleSearchResults}
          />
        );
      case 'calculator':
        return <MortgageCalculator />;
      case 'agents':
        return <AgentsPage />;
      default:
        return (
          <HomePage
            onPropertyView={handlePropertyView}
            onSearchResults={handleSearchResults}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={state.currentPage} onPageChange={handlePageChange} />
      <main>
        {renderCurrentPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;