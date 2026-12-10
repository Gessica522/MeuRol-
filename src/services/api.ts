
import { Platform } from 'react-native';

const API_URL = Platform.OS === 'web'
  ? 'http://localhost:3000'
  : 'http://10.0.0.110:3000';

export default API_URL;
