import React, { useState, useMemo, useRef } from 'react';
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
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as Haptics from 'expo-haptics';
import { samsungAccessories } from '../data/products';
import { Accessory } from '../types';

const { width } = Dimensions.get('window');

// 3D Accessory Model Component
function AccessoryModel3D({ type, color }: { type: string; color: string }) {
  const meshRef = useRef<any>();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const getShape = () => {
    switch (type) {
      case 'headphones':
        return <Sphere ref={meshRef} args={[0.6, 32, 32]} />;
      case 'watch':
        return <Sphere ref={meshRef} args={[0.4, 32, 32]} />;
      case 'charger':
        return <Sphere ref={meshRef} args={[0.3, 32, 32]} />;
      default:
        return <Sphere ref={meshRef} args={[0.5, 32, 32]} />;
    }
  };

  return (
    <>
      {getShape()}
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.2}
        speed={1.5}
        roughness={0.3}
      />
    </>
  );
}

interface AccessoryItemProps {
  accessory: Accessory;
  onPress: () => void;
}

const AccessoryItem: React.FC<AccessoryItemProps> = ({ accessory, onPress }) => {
  const [selectedColor, setSelectedColor] = useState(accessory.colors[0]);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'headphones':
        return 'headset';
      case 'watch':
        return 'watch';
      case 'charger':
        return 'battery-charging';
      case 'case':
        return 'phone-portrait';
      case 'cable':
        return 'flash';
      default:
        return 'cube';
    }
  };

  return (
    <TouchableOpacity style={styles.accessoryItem} onPress={handlePress}>
      <BlurView intensity={20} style={styles.accessoryBlur}>
        <View style={styles.accessoryContent}>
          {/* 3D Model Preview */}
          <View style={styles.model3DContainer}>
            <Canvas style={{ flex: 1 }}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} />
              <AccessoryModel3D type={accessory.type} color={selectedColor.hex} />
            </Canvas>
          </View>

          {/* Accessory Info */}
          <View style={styles.accessoryInfo}>
            <View style={styles.accessoryHeader}>
              <View style={styles.typeIconContainer}>
                <Ionicons 
                  name={getTypeIcon(accessory.type) as any} 
                  size={20} 
                  color="#007AFF" 
                />
              </View>
              <Text style={styles.accessoryType}>
                {accessory.type.charAt(0).toUpperCase() + accessory.type.slice(1)}
              </Text>
            </View>
            
            <Text style={styles.accessoryName}>{accessory.name}</Text>
            
            <View style={styles.priceContainer}>
              <Text style={styles.currentPrice}>${accessory.price}</Text>
              {accessory.originalPrice && (
                <Text style={styles.originalPrice}>${accessory.originalPrice}</Text>
              )}
              {accessory.discount && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>-{accessory.discount}%</Text>
                </View>
              )}
            </View>

            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={styles.rating}>{accessory.rating}</Text>
              <Text style={styles.reviews}>({accessory.reviews} reviews)</Text>
            </View>

            {/* Color Options */}
            <View style={styles.colorOptions}>
              {accessory.colors.map((color) => (
                <TouchableOpacity
                  key={color.name}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color.hex },
                    selectedColor.name === color.name && styles.colorOptionSelected
                  ]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </View>

            {/* Compatibility */}
            <View style={styles.compatibilityContainer}>
              <Text style={styles.compatibilityLabel}>Compatible with:</Text>
              <Text style={styles.compatibilityText}>
                {accessory.compatibleWith.slice(0, 2).join(', ')}
                {accessory.compatibleWith.length > 2 && ' +more'}
              </Text>
            </View>
          </View>
        </View>
      </BlurView>
    </TouchableOpacity>
  );
};

const AccessoriesScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All', icon: 'grid-outline' },
    { id: 'headphones', name: 'Audio', icon: 'headset-outline' },
    { id: 'watch', name: 'Wearables', icon: 'watch-outline' },
    { id: 'charger', name: 'Charging', icon: 'battery-charging-outline' },
    { id: 'case', name: 'Cases', icon: 'phone-portrait-outline' },
  ];

  const filteredAccessories = useMemo(() => {
    let filtered = samsungAccessories;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (accessory) =>
          accessory.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          accessory.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          accessory.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(accessory => accessory.type === selectedCategory);
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const handleAccessoryPress = (accessory: Accessory) => {
    console.log('Accessory pressed:', accessory.name);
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
            placeholder="Search accessories..."
            placeholderTextColor="#CCCCCC"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Category Filter */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons
                name={category.icon as any}
                size={20}
                color={selectedCategory === category.id ? '#000000' : '#FFFFFF'}
              />
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category.id && styles.categoryButtonTextActive
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results Header */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredAccessories.length} accessories found
        </Text>
        {searchQuery && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearSearchText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Accessories List */}
      <FlatList
        data={filteredAccessories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AccessoryItem
            accessory={item}
            onPress={() => handleAccessoryPress(item)}
          />
        )}
        contentContainerStyle={styles.accessoriesList}
        showsVerticalScrollIndicator={false}
      />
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
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 8,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryButtonText: {
    color: '#FFFFFF',
    marginLeft: 8,
    fontWeight: '600',
  },
  categoryButtonTextActive: {
    color: '#000000',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  resultsText: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  clearSearchText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  accessoriesList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  accessoryItem: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  accessoryBlur: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  accessoryContent: {
    flexDirection: 'row',
    padding: 16,
  },
  model3DContainer: {
    width: 100,
    height: 100,
    marginRight: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  accessoryInfo: {
    flex: 1,
  },
  accessoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  accessoryType: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  accessoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  currentPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 16,
    color: '#CCCCCC',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discountBadge: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
  colorOptions: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  colorOption: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorOptionSelected: {
    borderColor: '#007AFF',
  },
  compatibilityContainer: {
    marginTop: 8,
  },
  compatibilityLabel: {
    fontSize: 12,
    color: '#CCCCCC',
    marginBottom: 4,
  },
  compatibilityText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});

export default AccessoriesScreen;
