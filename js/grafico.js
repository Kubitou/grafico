const ctx = document.getElementById('goodCanvas1');
      
new Chart(ctx, {
  type: 'radar',
  data: {
    labels: ['Power', 'Speed', 'Range', 'Durability', 'Precision', 'Potential'],
    datasets: [{
      label: 'foda-se',
      data: [20, 30, 40, 30, 20, 15],
      borderWidth: 1,
    }]
    
  },
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
