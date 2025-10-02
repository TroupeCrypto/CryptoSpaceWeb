import { useState, useEffect } from 'react';
import axios from 'axios';
import useSWR from 'swr';
import { Box, Input, Button, Heading, Text, VStack } from '@chakra-ui/react';

// Fetcher for SWR
const fetcher = url => axios.get(url).then(res => res.data);

export default function Dashboard() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  // System status
  const { data: statusData, error: statusError } = useSWR('/api/nova-status', fetcher, {
    refreshInterval: 5000, // auto-refresh every 5 sec
  });

  // Handle AI prompt submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post('/api/nova-ai', { prompt });
      setResponse(res.data.result || 'No response from NOVA AI.');
      setPrompt('');
    } catch (err) {
      console.error('NOVA AI Error:', err);
      setResponse('Error: NOVA AI failed to process your request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={8}>
      <Heading mb={4}>NOVA AI Dashboard</Heading>

      {/* System Status */}
      <Text mb={6}>
        Status:{' '}
        {statusError
          ? 'Error fetching status'
          : statusData?.status || 'Loading...'}
      </Text>

      {/* AI Prompt Form */}
      <form onSubmit={handleSubmit}>
        <VStack align="start" spacing={3}>
          <Input
            placeholder="Ask NOVA something..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            isDisabled={loading}
          />
          <Button type="submit" colorScheme="blue" isLoading={loading}>
            Submit
          </Button>
        </VStack>
      </form>

      {/* AI Response */}
      {response && (
        <Box mt={6} p={4} borderWidth={1} borderRadius="md">
          <Heading size="sm" mb={2}>
            NOVA Response:
          </Heading>
          <Text whiteSpace="pre-wrap">{response}</Text>
        </Box>
      )}
    </Box>
  );
}
