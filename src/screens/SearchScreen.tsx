import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { samsungPhones, samsungAccessories } from '../data/products';
import { Product, Accessory } from '../types';

const { width } = Dimensions.get('window');

interface SearchResultItemProps {
  item: Product | Accessory;
  onPress: () => void;
}

const SearchResultItem: React.FC<SearchResultItemProps> = ({ item, onPress }) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const isProduct = 'model' in item;
  const product = isProduct ? item as Product : null;
  const accessory = !isProduct ? item as Accessory : null;

  return (
    <TouchableOpacity style={styles.resultItem} onPress={handlePress}>
      <BlurView intensity={20} style={styles.resultBlur}>
        <View style={styles.resultContent}>
          <View style={styles.resultImage}>
            <View style={[
              styles.imagePlaceholder,
              { backgroundColor: isProduct ? product?.colors[0].hex : accessory?.colors[0].hex }
            ]} />
            {isProduct && product?.isNew && (
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            )}
          </View>
          
          <View style={styles.resultInfo}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultName}>{item.name}</Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>
                  {isProduct ? 'Phone' : 'Accessory'}
                </Text>
              </View>
            </View>
            
            {isProduct && (
              <Text style={styles.resultModel}>{product?.model}</Text>
            )}
            
            <View style={styles.priceContainer}>
              <Text style={styles.currentPrice}>${item.price}</Text>
              {item.originalPrice && (
                <Text style={styles.originalPrice}>${item.originalPrice}</Text>
              )}
            </View>

            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.rating}>{item.rating}</Text>
              <Text style={styles.reviews}>({item.reviews})</Text>
            </View>

            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        </View>
      </BlurView>
    </TouchableOpacity>
  );
};

const SearchScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Galaxy S24',
    'Galaxy Buds',
    'Wireless Charger',
    'Galaxy Watch',
  ]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const results: (Product | Accessory)[] = [];

    // Search in phones
    samsungPhones.forEach(phone => {
      if (
        phone.name.toLowerCase().includes(query) ||
        phone.model.toLowerCase().includes(query) ||
        phone.features.some(feature => feature.toLowerCase().includes(query)) ||
        phone.description.toLowerCase().includes(query)
      ) {
        results.push(phone);
      }
    });

    // Search in accessories
    samsungAccessories.forEach(accessory => {
      if (
        accessory.name.toLowerCase().includes(query) ||
        accessory.type.toLowerCase().includes(query) ||
        accessory.description.toLowerCase().includes(query) ||
        accessory.compatibleWith.some(device => device.toLowerCase().includes(query))
      ) {
        results.push(accessory);
      }
    });

    return results;
  }, [searchQuery]);

  const popularSearches = [
    'Galaxy S24 Ultra',
    'Galaxy Z Fold5',
    'Galaxy Buds2 Pro',
    'Galaxy Watch6',
    'Wireless Charger',
    'Phone Cases',
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() && !recentSearches.includes(query)) {
      setRecentSearches(prev => [query, ...prev.slice(0, 4)]);
    }
  };

  const handleResultPress = (item: Product | Accessory) => {
    console.log('Search result pressed:', item.name);
    // Navigation logic would go here
  };

  const handleRecentSearchPress = (search: string) => {
    setSearchQuery(search);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  return (
    <LinearGradient
      colors={['#000000', '#1a1a1a', '#000000']}
      style={styles.container}
    >
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#CCCCCC" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Galaxy products..."
            placeholderTextColor="#CCCCCC"
            value={searchQuery}
            onChangeText={handleSearch}
            autoFocus={true}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#CCCCCC" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {searchQuery.length === 0 ? (
        // Search Suggestions
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                <TouchableOpacity onPress={clearRecentSearches}>
                  <Text style={styles.clearText}>Clear</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.searchTags}>
                {recentSearches.map((search, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.searchTag}
                    onPress={() => handleRecentSearchPress(search)}
                  >
                    <Ionicons name="time-outline" size={16} color="#CCCCCC" />
                    <Text style={styles.searchTagText}>{search}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Popular Searches */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Popular Searches</Text>
            <View style={styles.searchTags}>
              {popularSearches.map((search, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.searchTag}
                  onPress={() => handleSearch(search)}
                >
                  <Ionicons name="trending-up-outline" size={16} color="#007AFF" />
                  <Text style={styles.searchTagText}>{search}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Search Categories */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Browse Categories</Text>
            <View style={styles.categoriesGrid}>
              {[
                { name: 'Galaxy S24 Series', icon: 'phone-portrait', count: 3 },
                { name: 'Galaxy Z Series', icon: 'phone-portrait', count: 2 },
                { name: 'Galaxy A Series', icon: 'phone-portrait', count: 5 },
                { name: 'Audio & Wearables', icon: 'headset', count: 8 },
                { name: 'Charging', icon: 'battery-charging', count: 12 },
                { name: 'Cases & Protection', icon: 'shield', count: 15 },
              ].map((category, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.categoryCard}
                  onPress={() => handleSearch(category.name)}
                >
                  <View style={styles.categoryIcon}>
                    <Ionicons name={category.icon as any} size={24} color="#007AFF" />
                  </View>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.categoryCount}>{category.count} items</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        // Search Results
        <View style={styles.resultsContainer}>
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsText}>
              {searchResults.length} results for "{searchQuery}"
            </Text>
          </View>

          {searchResults.length > 0 ? (
            <FlatList
              data={searchResults}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <SearchResultItem
                  item={item}
                  onPress={() => handleResultPress(item)}
                />
              )}
              contentContainerStyle={styles.resultsList}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View style={styles.noResultsContainer}>
              <Ionicons name="search-outline" size={64} color="#666666" />
              <Text style={styles.noResultsTitle}>No results found</Text>
              <Text style={styles.noResultsText}>
                Try searching with different keywords or browse our categories
              </Text>
            </View>
          )}
        </View>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 12,
    marginRight: 12,
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  clearText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  searchTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  searchTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchTagText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginLeft: 8,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: (width - 60) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  categoryCount: {
    color: '#CCCCCC',
    fontSize: 12,
    textAlign: 'center',
  },
  resultsContainer: {
    flex: 1,
  },
  resultsHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  resultsText: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  resultsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  resultItem: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  resultBlur: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  resultContent: {
    flexDirection: 'row',
    padding: 16,
  },
  resultImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  imagePlaceholder: {
    flex: 1,
    borderRadius: 12,
  },
  newBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  newBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
  },
  resultInfo: {
    flex: 1,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  resultName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: '#007AFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  resultModel: {
    fontSize: 12,
    color: '#CCCCCC',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#CCCCCC',
    textDecorationLine: 'line-through',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 4,
    fontWeight: '600',
  },
  reviews: {
    fontSize: 12,
    color: '#CCCCCC',
    marginLeft: 4,
  },
  description: {
    fontSize: 12,
    color: '#CCCCCC',
    lineHeight: 16,
  },
  noResultsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  noResultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsText: {
    fontSize: 16,
    color: '#CCCCCC',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default SearchScreen;
