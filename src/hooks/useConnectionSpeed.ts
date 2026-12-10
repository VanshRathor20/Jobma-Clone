import { useCallback, useState } from 'react';
import RNFS from 'react-native-fs';

const useConnectionSpeed = () => {
  const [networkSpeed, setNetworkSpeed] = useState<any>(null);
  const [finalSpeed, setFinalSpeed] = useState<any | null>(null);
  const [isTesting, setIsTesting] = useState<boolean>(false);

  const measureSpeed = useCallback(async () => {
    setIsTesting(true);
    setNetworkSpeed(null);
    setFinalSpeed(null);
    const url = 'https://www.pexels.com/download/video/33892363/';
    const destination = `${RNFS.DocumentDirectoryPath}/test-video.mp4`;
    const startTime = Date.now();
    let latestMbps = 0;

    try {
      const file = RNFS.downloadFile({
        fromUrl: url,
        toFile: destination,
        progressDivider: 5,
        progressInterval: 200,
        progress: ({ bytesWritten }) => {
          const duration = (Date.now() - startTime) / 1000;
          if (duration <= 0 || bytesWritten <= 0) return;

          latestMbps = (bytesWritten * 8) / duration / (1024 * 1024);
          setNetworkSpeed(latestMbps.toFixed(2));
        },
      });

      const result = await file.promise;

      if (result.bytesWritten > 0) {
        const duration = Math.max(0.1, (Date.now() - startTime) / 1000);
        latestMbps = (result.bytesWritten * 8) / duration / (1024 * 1024);
      }
      const measuredSpeed = latestMbps.toFixed(2);
      setNetworkSpeed(measuredSpeed);
      setFinalSpeed(measuredSpeed);
    } catch (err) {
      console.log(err);
      setNetworkSpeed('0');
      setFinalSpeed('0');
    } finally {
      setIsTesting(false);
    }
  }, []);

  return {
    networkSpeed,
    measureSpeed,
    finalSpeed,
    isTesting,
    setFinalSpeed,
  };
};

export default useConnectionSpeed;
