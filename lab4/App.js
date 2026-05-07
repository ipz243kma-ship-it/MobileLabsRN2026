import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

export default function App() {
  const rootPath = FileSystem.documentDirectory + 'FileManagerLab/';
  const [currentPath, setCurrentPath] = useState(rootPath);
  const [items, setItems] = useState([]);

  const [memoryInfo, setMemoryInfo] = useState({
    total: 0,
    free: 0,
    used: 0,
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [mode, setMode] = useState('file'); // file, folder, edit
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    prepareAppFolder();
    loadMemoryInfo();
  }, []);

  const bytesToGB = (bytes) => {
    const value = Number(bytes) || 0;
    return (value / 1024 / 1024 / 1024).toFixed(2);
  };

  const prepareAppFolder = async () => {
    try {
      const info = await FileSystem.getInfoAsync(rootPath);

      if (!info.exists) {
        await FileSystem.makeDirectoryAsync(rootPath, {
          intermediates: true,
        });
      }

      await loadDirectory(rootPath);
    } catch (error) {
      Alert.alert('Error', 'Cannot prepare app folder:\n' + String(error));
    }
  };

  const loadMemoryInfo = async () => {
    try {
      const free = await FileSystem.getFreeDiskStorageAsync();
      const total = await FileSystem.getTotalDiskCapacityAsync();

      setMemoryInfo({
        total: total || 0,
        free: free || 0,
        used: (total || 0) - (free || 0),
      });
    } catch (error) {
      setMemoryInfo({
        total: 0,
        free: 0,
        used: 0,
      });
    }
  };

  const loadDirectory = async (path) => {
    try {
      const dirInfo = await FileSystem.getInfoAsync(path);

      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(path, {
          intermediates: true,
        });
      }

      const names = await FileSystem.readDirectoryAsync(path);

      const data = await Promise.all(
        names.map(async (itemName) => {
          const itemPath = path + itemName;
          const info = await FileSystem.getInfoAsync(itemPath);

          return {
            name: itemName,
            path: itemPath,
            isDirectory: !!info.isDirectory,
            size: info.size || 0,
            modificationTime: info.modificationTime || 0,
          };
        })
      );

      data.sort((a, b) => {
        if (a.isDirectory && !b.isDirectory) return -1;
        if (!a.isDirectory && b.isDirectory) return 1;
        return a.name.localeCompare(b.name);
      });

      setCurrentPath(path);
      setItems(data);
    } catch (error) {
      Alert.alert('Error', 'Cannot open directory:\n' + String(error));
    }
  };

  const goBack = () => {
    if (currentPath === rootPath) {
      Alert.alert('Info', 'You are already in the root folder');
      return;
    }

    const withoutLastSlash = currentPath.endsWith('/')
      ? currentPath.slice(0, -1)
      : currentPath;

    const parentPath =
      withoutLastSlash.substring(0, withoutLastSlash.lastIndexOf('/') + 1);

    if (parentPath.startsWith(rootPath)) {
      loadDirectory(parentPath);
    } else {
      loadDirectory(rootPath);
    }
  };

  const openCreateFile = () => {
    setMode('file');
    setName('');
    setContent('');
    setSelectedFile(null);
    setModalVisible(true);
  };

  const openCreateFolder = () => {
    setMode('folder');
    setName('');
    setContent('');
    setSelectedFile(null);
    setModalVisible(true);
  };

  const openEditFile = async (item) => {
    try {
      const text = await FileSystem.readAsStringAsync(item.path);

      setMode('edit');
      setName(item.name);
      setContent(text);
      setSelectedFile(item);
      setModalVisible(true);
    } catch (error) {
      Alert.alert('Error', 'Cannot read file:\n' + String(error));
    }
  };

  const createFile = async () => {
    const clearName = name.trim();

    if (!clearName) {
      Alert.alert('Error', 'Enter file name');
      return;
    }

    const finalName = clearName.endsWith('.txt')
      ? clearName
      : clearName + '.txt';

    const filePath = currentPath + finalName;

    try {
      const info = await FileSystem.getInfoAsync(filePath);

      if (info.exists) {
        Alert.alert('Error', 'File already exists');
        return;
      }

      await FileSystem.writeAsStringAsync(filePath, content || '');

      closeModal();
      await loadDirectory(currentPath);
      Alert.alert('Success', 'File created');
    } catch (error) {
      Alert.alert('Error', 'Cannot create file:\n' + String(error));
    }
  };

  const createFolder = async () => {
    const clearName = name.trim();

    if (!clearName) {
      Alert.alert('Error', 'Enter folder name');
      return;
    }

    const folderPath = currentPath + clearName + '/';

    try {
      const info = await FileSystem.getInfoAsync(folderPath);

      if (info.exists) {
        Alert.alert('Error', 'Folder already exists');
        return;
      }

      await FileSystem.makeDirectoryAsync(folderPath, {
        intermediates: true,
      });

      closeModal();
      await loadDirectory(currentPath);
      Alert.alert('Success', 'Folder created');
    } catch (error) {
      Alert.alert('Error', 'Cannot create folder:\n' + String(error));
    }
  };

  const saveFile = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'No file selected');
      return;
    }

    try {
      await FileSystem.writeAsStringAsync(selectedFile.path, content || '');

      closeModal();
      await loadDirectory(currentPath);
      Alert.alert('Success', 'File saved');
    } catch (error) {
      Alert.alert('Error', 'Cannot save file:\n' + String(error));
    }
  };

  const deleteItem = (item) => {
    Alert.alert('Delete', `Delete "${item.name}"?`, [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await FileSystem.deleteAsync(item.path, {
              idempotent: true,
            });

            await loadDirectory(currentPath);
            Alert.alert('Success', 'Deleted');
          } catch (error) {
            Alert.alert('Error', 'Cannot delete:\n' + String(error));
          }
        },
      },
    ]);
  };

  const showInfo = (item) => {
    const type = item.isDirectory
      ? 'Folder'
      : item.name.includes('.')
        ? item.name.split('.').pop()
        : 'File';

    const modified = item.modificationTime
      ? new Date(item.modificationTime * 1000).toLocaleString()
      : 'Unknown';

    Alert.alert(
      'Object info',
      `Name: ${item.name}
Type: ${type}
Size: ${item.size} bytes
Modified: ${modified}
Path: ${item.path}`
    );
  };

  const handleSave = () => {
    if (mode === 'file') createFile();
    if (mode === 'folder') createFolder();
    if (mode === 'edit') saveFile();
  };

  const closeModal = () => {
    setModalVisible(false);
    setMode('file');
    setName('');
    setContent('');
    setSelectedFile(null);
  };

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => {
          if (item.isDirectory) {
            loadDirectory(item.path + '/');
          } else {
            openEditFile(item);
          }
        }}
        onLongPress={() => {
          Alert.alert(item.name, 'Choose action', [
            {
              text: 'Info',
              onPress: () => showInfo(item),
            },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () => deleteItem(item),
            },
            {
              text: 'Cancel',
              style: 'cancel',
            },
          ]);
        }}
      >
        <Text style={styles.icon}>{item.isDirectory ? '📁' : '📄'}</Text>

        <View style={styles.itemTextBox}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemType}>
            {item.isDirectory ? 'Folder' : `${item.size} bytes`}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const visiblePath = currentPath.replace(rootPath, '/');

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>File Manager</Text>

      <View style={styles.memoryBox}>
        <Text style={styles.memoryText}>Total: {bytesToGB(memoryInfo.total)} GB</Text>
        <Text style={styles.memoryText}>Free: {bytesToGB(memoryInfo.free)} GB</Text>
        <Text style={styles.memoryText}>Used: {bytesToGB(memoryInfo.used)} GB</Text>
      </View>

      <View style={styles.pathBox}>
        <Text style={styles.pathLabel}>Current path:</Text>
        <Text style={styles.pathText}>{visiblePath}</Text>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={goBack}>
        <Text style={styles.buttonText}>⬅ Back</Text>
      </TouchableOpacity>

      <FlatList
        data={items}
        keyExtractor={(item) => item.path}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Directory is empty</Text>
        }
      />

      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.actionButton} onPress={openCreateFile}>
          <Text style={styles.buttonText}>+ File</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={openCreateFolder}>
          <Text style={styles.buttonText}>+ Folder</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <ScrollView>
            <Text style={styles.modalTitle}>
              {mode === 'file'
                ? 'Create text file'
                : mode === 'folder'
                  ? 'Create folder'
                  : 'Edit text file'}
            </Text>

            <TextInput
              style={styles.input}
              placeholder={mode === 'folder' ? 'Folder name' : 'File name'}
              value={name}
              onChangeText={setName}
              editable={mode !== 'edit'}
            />

            {mode !== 'folder' && (
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="File content"
                value={content}
                onChangeText={setContent}
                multiline
              />
            )}

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={closeModal}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f8ff',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 14,
  },

  memoryBox: {
    backgroundColor: '#dbeafe',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },

  memoryText: {
    fontSize: 15,
    marginBottom: 4,
  },

  pathBox: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },

  pathLabel: {
    fontSize: 12,
    color: '#64748b',
  },

  pathText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },

  backButton: {
    backgroundColor: '#64748b',
    padding: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },

  icon: {
    fontSize: 28,
    marginRight: 12,
  },

  itemTextBox: {
    flex: 1,
  },

  itemName: {
    fontSize: 17,
    fontWeight: '600',
  },

  itemType: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },

  emptyText: {
    textAlign: 'center',
    color: '#64748b',
    marginTop: 30,
  },

  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 10,
  },

  actionButton: {
    flex: 1,
    backgroundColor: '#0284c7',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

  modalContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
  },

  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  textArea: {
    minHeight: 220,
    textAlignVertical: 'top',
  },

  saveButton: {
    backgroundColor: '#16a34a',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },

  cancelButton: {
    backgroundColor: '#dc2626',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
});