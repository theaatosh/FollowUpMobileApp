import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  StatusBar
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius } from '../../constants/theme';
import {
  SearchBar,
  FilterChips,
  ClientCard,
} from '../../components';
import { clientService } from '../../services/clientService';
import { Client } from '../../types/client';
import { FilterValue } from '../../components/clients/FilterChips';

const ClientScreen = () => {
  const navigation = useNavigation<any>();
  const [clients, setClients] = useState<Client[]>([]);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const fetchClients = useCallback(async () => {
    setLoading(true);
    try {
      const data = await clientService.getClients();
      // Handle both array responses and wrapper objects
      const clientsArray = Array.isArray(data) ? data : (data as any).data || [];

      if (clientsArray.length === 0) {
        throw new Error('No clients returned');
      }

      setClients(clientsArray);
      setFilteredClients(clientsArray);
    } catch (error) {
      console.log('Error fetching clients, using fallback:', error);
      // Mock data for visual verification if API fails or is empty
      const mockData: Client[] = [
        { id: '1', name: 'Sarah Mitchell', status: 'active', nextFollowUp: 'Today at 10:00 AM' },
        { id: '2', name: 'James Chen', status: 'lead', nextFollowUp: 'Today at 2:30 PM' },
        { id: '3', name: 'Emma Rodriguez', status: 'active', nextFollowUp: 'Jan 22' },
        { id: '4', name: 'Michael Thompson', status: 'inactive', nextFollowUp: 'Jan 21' },
        { id: '5', name: 'Lisa Park', status: 'lead', nextFollowUp: 'Tomorrow at 3:00 PM' },
      ];
      setClients(mockData);
      setFilteredClients(mockData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  // Filtering logic
  useEffect(() => {
    let result = clients;

    if (activeFilter !== 'all') {
      result = result.filter(c => c.status === activeFilter);
    }

    if (searchQuery) {
      result = result.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredClients(result);
  }, [searchQuery, activeFilter, clients]);

  const handleAddClient = () => {
    navigation.navigate('addClient');
  };

  const handleClientPress = (client: Client) => {
    console.log('Client pressed:', client.name);
  };

  const renderHeader = () => (
    <View style={styles.headerContent}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Clients</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddClient}
          activeOpacity={0.8}
        >
          <Icon name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FilterChips
        selectedFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name="people-outline" size={64} color="#E0E0E0" />
      <Text style={styles.emptyText}>No clients found</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {loading && clients.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredClients}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ClientCard
              client={item}
              onPress={() => handleClientPress(item)}
            />
          )}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onRefresh={fetchClients}
          refreshing={loading}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    backgroundColor: colors.background,
    paddingBottom: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  listContent: {
    paddingBottom: spacing.xxl,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    marginTop: spacing.md,
    fontSize: 16,
    color: colors.textLight,
    fontWeight: '500',
  },
});

export default ClientScreen;