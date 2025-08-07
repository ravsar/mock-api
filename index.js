const express = require('express');
const cors = require('cors');
const { faker } = require('@faker-js/faker');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to generate random UIDs
const generateUID = (prefix) => `${prefix}-${faker.string.alphanumeric(8)}`;

// Helper function to generate random timestamps
const generateTimestamp = () => faker.date.recent({ days: 1 }).toISOString();

// Helper function to generate camera feeds
const generateCameraFeeds = () => [
  {
    cameraId: "WH-CAM-001",
    name: "Loading Dock 1",
    url: "rtsp://192.168.1.401:554/stream1",
  },
  {
    cameraId: "WH-CAM-002",
    name: "Loading Dock 2",
    url: "rtsp://192.168.1.402:554/stream1",
  },
  {
    cameraId: "WH-CAM-003",
    name: "Storage Zone A",
    url: "rtsp://192.168.1.403:554/stream1",
  },
];

// Helper function to generate chart data points
const generateChartData = (type, hours = 3) => {
  const dataPoints = [];
  const now = new Date();
  
  for (let i = hours - 1; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000).toISOString();
    dataPoints.push({
      timestamp,
      value: faker.number.int({ min: 0, max: 100 })
    });
  }
  
  return {
    type,
    dataPoints
  };
};

// Helper function to generate OEE breakdown
const generateOEEData = () => {
  const availability = faker.number.int({ min: 70, max: 95 });
  const performance = faker.number.int({ min: 65, max: 90 });
  const quality = faker.number.int({ min: 75, max: 95 });
  
  return {
    type: "donut",
    dataPoints: [{ timestamp: generateTimestamp(), value: Math.round((availability + performance + quality) / 3) }],
    breakdown: [
      { label: "Availability", value: availability, percentage: availability },
      { label: "Performance Rate", value: performance, percentage: performance },
      { label: "Quality Rate", value: quality, percentage: quality },
    ],
  };
};

// Main data generation function
const generateFactoryData = () => {
  const timestamp = generateTimestamp();
  const shiftNames = ['A', 'B', 'C'];
  const shiftName = faker.helpers.arrayElement(shiftNames);
  
  // Generate shift timestamps
  const shiftStart = new Date(timestamp);
  shiftStart.setHours(shiftStart.getHours() - faker.number.int({ min: 1, max: 8 }));
  const shiftEnd = new Date(shiftStart);
  shiftEnd.setHours(shiftEnd.getHours() + 8);

  // Generate critical action items
  const criticalItems = [];
  const criticalCount = faker.number.int({ min: 1, max: 4 });
  
  for (let i = 0; i < criticalCount; i++) {
    const severity = faker.helpers.arrayElement(['high', 'medium', 'low']);
    const locations = ['Welding Robot Station', 'Assembly Line A', 'Quality Check Station', 'Packaging Area'];
    
    criticalItems.push({
      uid: generateUID('critical-item'),
      timestamp: generateTimestamp(),
      title: faker.helpers.arrayElement([
        'Critical Quality Incident',
        'OEE Percentage Dropped',
        'Machine Malfunction',
        'Safety Alert'
      ]),
      description: faker.lorem.sentence(),
      actionRequired: faker.helpers.arrayElement(['Review', 'Immediate Action', 'Investigation']),
      severity,
      location: faker.helpers.arrayElement(locations),
    });
  }

  // Generate tasks
  const tasks = [];
  const taskCount = faker.number.int({ min: 2, max: 5 });
  
  for (let i = 0; i < taskCount; i++) {
    tasks.push({
      uid: generateUID('task'),
      timestamp: generateTimestamp(),
      title: faker.helpers.arrayElement([
        'Power consumption issue',
        'Machine maintenance',
        'Quality incidents',
        'Safety inspection',
        'Equipment calibration'
      ]),
      status: faker.helpers.arrayElement(['completed', 'pending', 'in-progress']),
      priority: faker.helpers.arrayElement(['high', 'medium', 'low']),
    });
  }

  // Generate metrics
  const metrics = [
    {
      uid: generateUID('metric-production'),
      timestamp,
      label: "Production",
      value: faker.number.int({ min: 70, max: 100 }),
      unit: "%",
      trend: {
        direction: faker.helpers.arrayElement(['up', 'down', 'stable']),
        percentage: faker.number.int({ min: 0, max: 30 }),
        period: "vs last shift"
      },
      status: faker.helpers.arrayElement(['normal', 'warning', 'critical']),
      alerts: faker.helpers.maybe(() => [{
        uid: generateUID('alert'),
        timestamp: generateTimestamp(),
        message: faker.lorem.sentence(),
        type: faker.helpers.arrayElement(['info', 'warning', 'critical'])
      }], { probability: 0.3 }),
      recommendedActions: [{
        uid: generateUID('action'),
        timestamp,
        description: faker.helpers.arrayElement([
          'No Action Needed',
          'Review production metrics',
          'Check equipment status'
        ]),
        priority: faker.helpers.arrayElement(['low', 'medium', 'high']),
        status: faker.helpers.arrayElement(['completed', 'pending'])
      }],
      chartData: generateChartData('line'),
      cameraFeeds: generateCameraFeeds(),
    },
    {
      uid: generateUID('metric-downtime'),
      timestamp,
      label: "Downtime Events",
      value: faker.number.int({ min: 0, max: 5 }),
      trend: {
        direction: faker.helpers.arrayElement(['up', 'down', 'stable']),
        percentage: faker.number.int({ min: 0, max: 50 }),
        period: "vs last shift"
      },
      status: faker.helpers.arrayElement(['normal', 'warning', 'critical']),
      alerts: [],
      recommendedActions: [],
      chartData: generateChartData('bar'),
      cameraFeeds: generateCameraFeeds(),
    },
    {
      uid: generateUID('metric-quality'),
      timestamp,
      label: "Quality Incidents",
      value: faker.number.int({ min: 0, max: 100 }),
      trend: {
        direction: faker.helpers.arrayElement(['up', 'down', 'stable']),
        percentage: faker.number.int({ min: 0, max: 50 }),
        period: "vs target"
      },
      status: faker.helpers.arrayElement(['normal', 'warning', 'critical']),
      alerts: faker.helpers.maybe(() => [{
        uid: generateUID('alert'),
        timestamp: generateTimestamp(),
        message: faker.lorem.sentence(),
        type: faker.helpers.arrayElement(['info', 'warning', 'critical'])
      }], { probability: 0.4 }),
      recommendedActions: [{
        uid: generateUID('action'),
        timestamp,
        description: faker.helpers.arrayElement([
          'Review incident report',
          'Check quality metrics',
          'Investigate root cause'
        ]),
        priority: faker.helpers.arrayElement(['low', 'medium', 'high']),
        status: faker.helpers.arrayElement(['completed', 'pending'])
      }],
      chartData: generateChartData('bar'),
      cameraFeeds: generateCameraFeeds(),
    },
    {
      uid: generateUID('metric-oee'),
      timestamp,
      label: "OEE",
      value: faker.number.int({ min: 60, max: 95 }),
      unit: "%",
      trend: {
        direction: faker.helpers.arrayElement(['up', 'down', 'stable']),
        percentage: faker.number.int({ min: 0, max: 30 }),
        period: "vs target"
      },
      status: faker.helpers.arrayElement(['normal', 'warning', 'critical']),
      alerts: [],
      recommendedActions: [{
        uid: generateUID('action'),
        timestamp,
        description: faker.helpers.arrayElement([
          'Investigate die alignment and lubrication',
          'Monitor sensor performance',
          'Check equipment efficiency'
        ]),
        priority: faker.helpers.arrayElement(['low', 'medium', 'high']),
        status: faker.helpers.arrayElement(['completed', 'pending'])
      }],
      chartData: generateOEEData(),
      cameraFeeds: generateCameraFeeds(),
    }
  ];

  return {
    uid: generateUID('operational'),
    timestamp,
    shift: {
      name: shiftName,
      startTimestamp: shiftStart.toISOString(),
      endTimestamp: shiftEnd.toISOString(),
    },
    factoryOverviewSummary: {
      uid: generateUID('overview'),
      timestamp,
      criticalActionRequired: {
        uid: generateUID('critical'),
        timestamp,
        count: criticalCount,
        items: criticalItems,
      },
      casesDeprioritized: {
        uid: generateUID('cases'),
        timestamp,
        percentage: faker.number.int({ min: 80, max: 98 }),
        totalCases: faker.number.int({ min: 30, max: 100 }),
        deprioritizedCount: faker.number.int({ min: 20, max: 80 }),
        status: "Cases requiring deep analysis",
      },
      taskCompleted: {
        uid: generateUID('tasks'),
        timestamp,
        status: "Task Completed",
        tasks,
      },
    },
    criticalOperationalMetrics: {
      uid: generateUID('metrics'),
      timestamp,
      metrics,
    },
  };
};

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Factory Dashboard Mock API',
    version: '1.0.0',
    endpoints: {
      '/data': 'GET - Returns factory dashboard data'
    }
  });
});

app.get('/data', (req, res) => {
  try {
    const data = generateFactoryData();
    res.json(data);
  } catch (error) {
    console.error('Error generating data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Factory Dashboard Mock API running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Data endpoint: http://localhost:${PORT}/data`);
});

module.exports = app;
