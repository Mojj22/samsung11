import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { customerServices } from '../data/products';
import { CustomerService } from '../types';

const { width } = Dimensions.get('window');

interface ServiceCardProps {
  service: CustomerService;
  onPress: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onPress }) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const getIconColor = () => {
    if (!service.isAvailable) return '#666666';
    switch (service.type) {
      case 'phone':
        return '#007AFF';
      case 'chat':
        return '#34C759';
      case 'email':
        return '#FF9500';
      case 'store':
        return '#AF52DE';
      default:
        return '#007AFF';
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.serviceCard, !service.isAvailable && styles.serviceCardDisabled]} 
      onPress={handlePress}
      disabled={!service.isAvailable}
    >
      <BlurView intensity={20} style={styles.serviceBlur}>
        <View style={styles.serviceContent}>
          <View style={styles.serviceHeader}>
            <View style={[styles.iconContainer, { backgroundColor: getIconColor() + '20' }]}>
              <Ionicons 
                name={service.icon as any} 
                size={24} 
                color={getIconColor()} 
              />
            </View>
            <View style={styles.serviceInfo}>
              <Text style={[styles.serviceTitle, !service.isAvailable && styles.disabledText]}>
                {service.title}
              </Text>
              <Text style={[styles.serviceDescription, !service.isAvailable && styles.disabledText]}>
                {service.description}
              </Text>
            </View>
            {service.isAvailable && (
              <Ionicons name="chevron-forward" size={20} color="#CCCCCC" />
            )}
          </View>
          
          <View style={styles.serviceDetails}>
            <Text style={[styles.contactInfo, !service.isAvailable && styles.disabledText]}>
              {service.contact}
            </Text>
            <Text style={[styles.hoursInfo, !service.isAvailable && styles.disabledText]}>
              {service.hours}
            </Text>
          </View>

          {!service.isAvailable && (
            <View style={styles.unavailableBadge}>
              <Text style={styles.unavailableText}>Currently Unavailable</Text>
            </View>
          )}
        </View>
      </BlurView>
    </TouchableOpacity>
  );
};

const CustomerServiceScreen: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleServicePress = (service: CustomerService) => {
    if (!service.isAvailable) return;

    setSelectedService(service.id);

    switch (service.type) {
      case 'phone':
        handlePhoneCall(service.contact);
        break;
      case 'chat':
        handleLiveChat();
        break;
      case 'email':
        handleEmailSupport(service.contact);
        break;
      case 'store':
        handleStoreLocator();
        break;
    }
  };

  const handlePhoneCall = (phoneNumber: string) => {
    const cleanNumber = phoneNumber.replace(/[^\d+]/g, '');
    Linking.openURL(`tel:${cleanNumber}`).catch(() => {
      Alert.alert('Error', 'Unable to make phone call');
    });
  };

  const handleLiveChat = () => {
    Alert.alert(
      'Live Chat',
      'Live chat feature will be available soon. Please use phone support for immediate assistance.',
      [{ text: 'OK' }]
    );
  };

  const handleEmailSupport = (email: string) => {
    Linking.openURL(`mailto:${email}`).catch(() => {
      Alert.alert('Error', 'Unable to open email client');
    });
  };

  const handleStoreLocator = () => {
    Linking.openURL('https://www.samsung.com/us/samsung-experience-store').catch(() => {
      Alert.alert('Error', 'Unable to open store locator');
    });
  };

  const quickActions = [
    {
      title: 'Track Order',
      icon: 'location-outline',
      action: () => Alert.alert('Track Order', 'Order tracking feature coming soon!'),
    },
    {
      title: 'Warranty Check',
      icon: 'shield-checkmark-outline',
      action: () => Alert.alert('Warranty Check', 'Warranty check feature coming soon!'),
    },
    {
      title: 'Device Setup',
      icon: 'phone-portrait-outline',
      action: () => Alert.alert('Device Setup', 'Device setup guide coming soon!'),
    },
    {
      title: 'Trade-In',
      icon: 'swap-horizontal-outline',
      action: () => Alert.alert('Trade-In', 'Trade-in program coming soon!'),
    },
  ];

  return (
    <LinearGradient
      colors={['#000000', '#1a1a1a', '#000000']}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Customer Service</Text>
          <Text style={styles.headerSubtitle}>
            We're here to help you with all your Samsung Galaxy needs
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickActionButton}
                onPress={action.action}
              >
                <View style={styles.quickActionIcon}>
                  <Ionicons name={action.icon as any} size={24} color="#007AFF" />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Support Options */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Get Support</Text>
          {customerServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onPress={() => handleServicePress(service)}
            />
          ))}
        </View>

        {/* FAQ Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <View style={styles.faqContainer}>
            {[
              {
                question: 'How do I set up my new Galaxy device?',
                answer: 'Use Samsung Smart Switch to transfer data from your old device.'
              },
              {
                question: 'What is Samsung Care+?',
                answer: 'Samsung Care+ provides extended warranty and accidental damage protection.'
              },
              {
                question: 'How long is the warranty?',
                answer: 'Most Galaxy devices come with a 2-year manufacturer warranty.'
              },
              {
                question: 'Can I trade in my old device?',
                answer: 'Yes, Samsung offers trade-in programs for eligible devices.'
              }
            ].map((faq, index) => (
              <View key={index} style={styles.faqItem}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <BlurView intensity={20} style={styles.contactCard}>
            <View style={styles.contactContent}>
              <View style={styles.contactItem}>
                <Ionicons name="call" size={20} color="#007AFF" />
                <View style={styles.contactDetails}>
                  <Text style={styles.contactLabel}>Phone Support</Text>
                  <Text style={styles.contactValue}>1-800-SAMSUNG</Text>
                </View>
              </View>
              
              <View style={styles.contactItem}>
                <Ionicons name="mail" size={20} color="#007AFF" />
                <View style={styles.contactDetails}>
                  <Text style={styles.contactLabel}>Email Support</Text>
                  <Text style={styles.contactValue}>support@samsung.com</Text>
                </View>
              </View>
              
              <View style={styles.contactItem}>
                <Ionicons name="time" size={20} color="#007AFF" />
                <View style={styles.contactDetails}>
                  <Text style={styles.contactLabel}>Support Hours</Text>
                  <Text style={styles.contactValue}>Mon-Fri: 8AM-12AM EST</Text>
                  <Text style={styles.contactValue}>Sat-Sun: 9AM-11PM EST</Text>
                </View>
              </View>
            </View>
          </BlurView>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#CCCCCC',
    textAlign: 'center',
    lineHeight: 24,
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: (width - 60) / 2,
    alignItems: 'center',
    padding: 20,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  serviceCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  serviceCardDisabled: {
    opacity: 0.6,
  },
  serviceBlur: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  serviceContent: {
    padding: 20,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  serviceDetails: {
    marginTop: 8,
  },
  contactInfo: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    marginBottom: 4,
  },
  hoursInfo: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  disabledText: {
    color: '#666666',
  },
  unavailableBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  unavailableText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  faqContainer: {
    // FAQ container styles
  },
  faqItem: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#CCCCCC',
    lineHeight: 20,
  },
  contactCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  contactContent: {
    padding: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactDetails: {
    marginLeft: 16,
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default CustomerServiceScreen;
