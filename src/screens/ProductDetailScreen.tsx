import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as Haptics from 'expo-haptics';
import { samsungPhones } from '../data/products';
import { Product, ProductColor } from '../types';

const { width, height } = Dimensions.get('window');

// 3D Product Model Component
function ProductModel3D({ product, selectedColor }: { product: Product; selectedColor: ProductColor }) {
  const meshRef = useRef<any>();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Box ref={meshRef} args={[0.8, 1.6, 0.1]}>
      <MeshDistortMaterial
        color={selectedColor.hex}
        attach="material"
        distort={0.1}
        speed={1}
        roughness={0.2}
      />
    </Box>
  );
}

interface ProductDetailScreenProps {
  route: {
    params: {
      productId: string;
    };
  };
}

const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ route }) => {
  const { productId } = route.params;
  const product = samsungPhones.find(p => p.id === productId);
  
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product?.colors[0] || { name: 'Black', hex: '#000000', image: '' }
  );
  const [selectedStorage, setSelectedStorage] = useState<string>('256GB');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Product not found</Text>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out the ${product.name} - ${product.description}`,
        url: `https://samsung.com/galaxy/${product.id}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleAddToCart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    // Add to cart logic would go here
    console.log('Added to cart:', product.name, selectedColor, selectedStorage, quantity);
  };

  const handleBuyNow = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    // Buy now logic would go here
    console.log('Buy now:', product.name, selectedColor, selectedStorage, quantity);
  };

  return (
    <LinearGradient
      colors={['#000000', '#1a1a1a', '#000000']}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 3D Model Section */}
        <View style={styles.modelSection}>
          <View style={styles.model3DContainer}>
            <Canvas style={{ flex: 1 }}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} />
              <ProductModel3D product={product} selectedColor={selectedColor} />
              <OrbitControls enableZoom={true} enablePan={false} />
            </Canvas>
          </View>
          
          {/* Product Badges */}
          <View style={styles.badgesContainer}>
            {product.isNew && (
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            )}
            {product.isPopular && (
              <View style={styles.popularBadge}>
                <Ionicons name="star" size={12} color="#FFD700" />
                <Text style={styles.popularBadgeText}>Popular</Text>
              </View>
            )}
            {product.discount && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountBadgeText}>-{product.discount}%</Text>
              </View>
            )}
          </View>
        </View>

        {/* Product Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.productHeader}>
            <Text style={styles.productName}>{product.name}</Text>
            <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
              <Ionicons name="share-outline" size={24} color="#007AFF" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.productModel}>{product.model}</Text>
          
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>${product.price}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice}</Text>
            )}
          </View>

          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={20} color="#FFD700" />
            <Text style={styles.rating}>{product.rating}</Text>
            <Text style={styles.reviews}>({product.reviews} reviews)</Text>
          </View>

          <Text style={styles.description}>{product.description}</Text>
        </View>

        {/* Color Selection */}
        <View style={styles.selectionSection}>
          <Text style={styles.selectionTitle}>Color: {selectedColor.name}</Text>
          <View style={styles.colorOptions}>
            {product.colors.map((color) => (
              <TouchableOpacity
                key={color.name}
                style={[
                  styles.colorOption,
                  { backgroundColor: color.hex },
                  selectedColor.name === color.name && styles.colorOptionSelected
                ]}
                onPress={() => setSelectedColor(color)}
              >
                {selectedColor.name === color.name && (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Storage Selection */}
        <View style={styles.selectionSection}>
          <Text style={styles.selectionTitle}>Storage</Text>
          <View style={styles.storageOptions}>
            {['128GB', '256GB', '512GB', '1TB'].map((storage) => (
              <TouchableOpacity
                key={storage}
                style={[
                  styles.storageOption,
                  selectedStorage === storage && styles.storageOptionSelected
                ]}
                onPress={() => setSelectedStorage(storage)}
              >
                <Text style={[
                  styles.storageOptionText,
                  selectedStorage === storage && styles.storageOptionTextSelected
                ]}>
                  {storage}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          {product.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#34C759" />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Specifications */}
        <View style={styles.specificationsSection}>
          <Text style={styles.sectionTitle}>Specifications</Text>
          <BlurView intensity={20} style={styles.specsContainer}>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Display</Text>
              <Text style={styles.specValue}>{product.specifications.display}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Processor</Text>
              <Text style={styles.specValue}>{product.specifications.processor}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Memory</Text>
              <Text style={styles.specValue}>{product.specifications.memory}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Storage</Text>
              <Text style={styles.specValue}>{product.specifications.storage}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Camera</Text>
              <Text style={styles.specValue}>{product.specifications.camera}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Battery</Text>
              <Text style={styles.specValue}>{product.specifications.battery}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Operating System</Text>
              <Text style={styles.specValue}>{product.specifications.os}</Text>
            </View>
          </BlurView>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
            <Ionicons name="cart-outline" size={24} color="#000000" />
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.buyNowButton} onPress={handleBuyNow}>
            <Text style={styles.buyNowText}>Buy Now</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  modelSection: {
    height: height * 0.4,
    position: 'relative',
  },
  model3DContainer: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  badgesContainer: {
    position: 'absolute',
    top: 20,
    left: 20,
    flexDirection: 'row',
  },
  newBadge: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  newBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  popularBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  popularBadgeText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  discountBadge: {
    backgroundColor: '#34C759',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  discountBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoSection: {
    padding: 20,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  productName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  shareButton: {
    padding: 8,
  },
  productModel: {
    fontSize: 16,
    color: '#CCCCCC',
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  currentPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginRight: 12,
  },
  originalPrice: {
    fontSize: 20,
    color: '#CCCCCC',
    textDecorationLine: 'line-through',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  rating: {
    fontSize: 18,
    color: '#FFFFFF',
    marginLeft: 8,
    fontWeight: '600',
  },
  reviews: {
    fontSize: 14,
    color: '#CCCCCC',
    marginLeft: 8,
  },
  description: {
    fontSize: 16,
    color: '#CCCCCC',
    lineHeight: 24,
  },
  selectionSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  selectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  colorOptions: {
    flexDirection: 'row',
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 3,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorOptionSelected: {
    borderColor: '#007AFF',
  },
  storageOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  storageOption: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginRight: 12,
    marginBottom: 12,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  storageOptionSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  storageOptionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  storageOptionTextSelected: {
    color: '#000000',
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 12,
    flex: 1,
  },
  specificationsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  specsContainer: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  specLabel: {
    fontSize: 16,
    color: '#CCCCCC',
    fontWeight: '500',
  },
  specValue: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  actionSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 12,
  },
  addToCartButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
  },
  addToCartText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  buyNowButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
  },
  buyNowText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
});

export default ProductDetailScreen;
