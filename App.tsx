import { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    FlatList,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTodos } from './src/hooks/useTodos';
import { TodoItem } from './src/components/TodoItem';
import { Todo } from './src/api/todos';

export default function App() {
    const { todos, loading, addTodo, toggleTodo, deleteTodo } = useTodos();
    const [newTodo, setNewTodo] = useState<string>('');

    const handleAddTodo = async () => {
        const success = await addTodo(newTodo);
        if (success) {
            setNewTodo('');
        }
    };

    const renderItem = ({ item }: { item: Todo }) => (
        <TodoItem
            item={item}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
        />
    );

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.innerContainer}>
                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Tasks</Text>
                    <Text style={styles.subtitle}>What do you need to get done?</Text>
                </View>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Add a new task..."
                        placeholderTextColor="#94a3b8"
                        value={newTodo}
                        onChangeText={setNewTodo}
                        onSubmitEditing={handleAddTodo}
                    />
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={handleAddTodo}
                        activeOpacity={0.8}
                        disabled={!newTodo.trim()}
                    >
                        <MaterialIcons name="add" size={28} color="#ffffff" />
                    </TouchableOpacity>
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#6366f1" />
                    </View>
                ) : (
                    <FlatList
                        data={todos}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderItem}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <MaterialIcons name="done-all" size={64} color="#334155" />
                                <Text style={styles.emptyText}>You're all caught up!</Text>
                            </View>
                        }
                    />
                )}
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
    },
    innerContainer: {
        flex: 1,
        maxWidth: 600,
        width: '100%',
        alignSelf: 'center',
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    headerContainer: {
        marginBottom: 30,
    },
    title: {
        fontSize: 40,
        fontWeight: '800',
        color: '#f8fafc',
        letterSpacing: -1,
    },
    subtitle: {
        fontSize: 16,
        color: '#94a3b8',
        marginTop: 8,
        fontWeight: '500',
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 24,
        alignItems: 'center',
        backgroundColor: '#1e293b',
        borderRadius: 16,
        padding: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    input: {
        flex: 1,
        color: '#f8fafc',
        fontSize: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        outlineStyle: 'none' as any,
    },
    addButton: {
        backgroundColor: '#6366f1',
        borderRadius: 12,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        paddingBottom: 40,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },
    emptyText: {
        marginTop: 16,
        fontSize: 18,
        color: '#64748b',
        fontWeight: '600',
    },
});
