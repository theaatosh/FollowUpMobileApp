import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Alert,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, borderRadius } from '../../constants/theme';
import { FormInput, StatusPicker } from '../../components';
import { clientService } from '../../services/clientService';
import { ClientStatus } from '../../types/client';

const AddClientScreen = () => {
    const navigation = useNavigation();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<ClientStatus>('lead');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleClose = () => {
        navigation.goBack();
    };

    const handleAddClient = async () => {
        if (!name.trim()) {
            Alert.alert('Required field', 'Please enter the client name.');
            return;
        }

        setIsSubmitting(true);
        try {
            await clientService.createClient({
                name: name.trim(),
                phone: phone.trim(),
                email: email.trim(),
                status,
            });
            navigation.goBack();
        } catch (error) {
            console.error('Error creating client:', error);
            Alert.alert('Error', 'Could not create client. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>New Client</Text>
                    <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                        <Icon name="close" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.form}
                    contentContainerStyle={styles.formContent}
                    showsVerticalScrollIndicator={false}
                >
                    <FormInput
                        label="Name"
                        required
                        value={name}
                        onChangeText={setName}
                        placeholder="Client name"
                        icon="person-outline"
                        autoCapitalize="words"
                    />

                    <FormInput
                        label="Phone"
                        value={phone}
                        onChangeText={setPhone}
                        placeholder="+1 (555) 123-4567"
                        icon="call-outline"
                        keyboardType="phone-pad"
                    />

                    <FormInput
                        label="Email"
                        value={email}
                        onChangeText={setEmail}
                        placeholder="client@example.com"
                        icon="mail-outline"
                        keyboardType="email-address"
                    />

                    <StatusPicker
                        value={status}
                        onSelect={setStatus}
                    />
                </ScrollView>

                {/* Footer Action */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[
                            styles.submitButton,
                            isSubmitting && styles.disabledButton
                        ]}
                        onPress={handleAddClient}
                        disabled={isSubmitting}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.submitButtonText}>
                            {isSubmitting ? 'Adding...' : 'Add Client'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text,
    },
    closeButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    form: {
        flex: 1,
    },
    formContent: {
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
        paddingBottom: spacing.xxl,
    },
    footer: {
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.lg,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    submitButton: {
        backgroundColor: colors.primary,
        height: 56,
        borderRadius: borderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    disabledButton: {
        opacity: 0.7,
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
});

export default AddClientScreen;
