import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Todo } from '../api/todos';

interface TodoItemProps {
    item: Todo;
    onToggle: (id: number, currentStatus: boolean) => void;
    onDelete: (id: number) => void;
}

export function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
    return (
        <View style={styles.todoItem}>
            <TouchableOpacity
                style={styles.todoCheckbox}
                onPress={() => onToggle(item.id, item.completed)}
                activeOpacity={0.7}
            >
                <MaterialIcons
                    name={item.completed ? 'check-circle' : 'radio-button-unchecked'}
                    size={28}
                    color={item.completed ? '#10b981' : '#64748b'}
                />
            </TouchableOpacity>
            <Text
                style={[styles.todoText, item.completed && styles.todoTextCompleted]}
                numberOfLines={2}
            >
                {item.title}
            </Text>
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => onDelete(item.id)}
                activeOpacity={0.7}
            >
                <MaterialIcons name="delete-outline" size={24} color="#ef4444" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    todoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    todoCheckbox: {
        marginRight: 12,
    },
    todoText: {
        flex: 1,
        fontSize: 16,
        color: '#f1f5f9',
        fontWeight: '500',
    },
    todoTextCompleted: {
        textDecorationLine: 'line-through',
        color: '#64748b',
    },
    deleteButton: {
        padding: 4,
        marginLeft: 8,
    },
});
