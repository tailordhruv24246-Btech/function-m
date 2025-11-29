const events = [
    {
      id: 1,
      name: 'College Festival',
      date: '2024-03-01',
      time: '10:00 AM',
      location: 'College Grounds',
      description: 'Annual college festival with music, dance, and food.',
      image: 'https://example.com/festival.jpg',
      booked: false,
    },
    {
      id: 2,
      name: 'Sports Day',
      date: '2024-03-15',
      time: '9:00 AM',
      location: 'College Stadium',
      description: 'Annual sports day with various events and competitions.',
      image: 'https://example.com/sports.jpg',
      booked: false,
    },
    {
      id: 3,
      name: 'Cultural Night',
      date: '2024-03-20',
      time: '6:00 PM',
      location: 'College Auditorium',
      description: 'Cultural night with music, dance, and drama performances.',
      image: 'https://example.com/cultural.jpg',
      booked: false,
    },
  ];
  
  function renderEvents() {
    const upcomingEventsContainer = document.getElementById('upcoming-events');
    const bookedEventsContainer = document.getElementById('booked-events');
    bookedEventsContainer.innerHTML = '';
  
    events.forEach(event => {
      const eventElement = document.createElement('li');
      eventElement.classList.add('event-item');
  
      eventElement.innerHTML = `
        <img src="${event.image}" alt="${event.name}" class="event-image" />
        <div class="event-details">
          <div class="event-name">${event.name}</div>
          <div class="event-info">${event.date} | ${event.time} | ${event.location}</div>
        </div>
        <button class="button ${event.booked ? 'download-button' : 'book-button'}">
          ${event.booked ? 'Download Ticket' : 'Book Now'}
        </button>
      `;
  
      const button = eventElement.querySelector('button');
      button.addEventListener('click', () => {
        if (!event.booked) {
          bookEvent(event.id);
        } else {
          downloadTicket(event.id);
        }
      });
  
      if (event.booked) {
        bookedEventsContainer.appendChild(eventElement);
      } else {
        upcomingEventsContainer.appendChild(eventElement);
      }
    });
  
    // Show message if no booked events
    if (events.every(event => !event.booked)) {
      const noBookedEvents = document.getElementById('no-booked-events');
      noBookedEvents.style.display = 'block';
    } else {
      document.getElementById('no-booked-events').style.display = 'none';
    }
  }
  
  function bookEvent(id) {
    const event = events.find(event => event.id === id);
    if (event) {
      event.booked = true;
      renderEvents();
    }
  }
  
  function downloadTicket(id) {
    const event = events.find(event => event.id === id);
    if (event) {
      console.log(`Downloading ticket for ${event.name}...`);
    }
  }
  
  renderEvents();
  