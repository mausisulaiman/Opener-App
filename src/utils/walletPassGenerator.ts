// Utility to simulate pass generation data structure
export const generatePassData = (show: any, user: any) => {
  return {
    passTypeIdentifier: 'pass.com.opener.ticket',
    formatVersion: 1,
    serialNumber: `TICKET-${show.id}-${user.id}`,
    description: `Ticket for ${show.title}`,
    organizationName: 'Opener',
    teamIdentifier: 'OPENER_TEAM_ID',
    backgroundColor: 'rgb(79, 70, 229)',
    // Indigo-600
    foregroundColor: 'rgb(255, 255, 255)',
    labelColor: 'rgb(255, 255, 255)',
    logoText: 'Opener',
    barcode: {
      message: `OPENER-${show.id}-${user.id}`,
      format: 'PKBarcodeFormatQR',
      messageEncoding: 'iso-8859-1'
    },
    eventTicket: {
      primaryFields: [{
        key: 'event',
        label: 'EVENT',
        value: show.title
      }],
      secondaryFields: [{
        key: 'venue',
        label: 'VENUE',
        value: show.venue
      }, {
        key: 'date',
        label: 'DATE',
        value: new Date(show.date).toLocaleDateString()
      }],
      auxiliaryFields: [{
        key: 'time',
        label: 'TIME',
        value: show.time || '8:00 PM'
      }, {
        key: 'loadin',
        label: 'LOAD IN',
        value: '6:00 PM'
      }]
    }
  };
};