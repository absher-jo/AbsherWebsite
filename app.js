var express = require('express');


const { initializeApp, applicationDefault, cert } = require('firebase-admin/app');
const { getFirestore, Timestamp, FieldValue, Filter } = require('firebase-admin/firestore');

const serviceAccount = require('./absher-927fe-firebase-adminsdk-fbsvc-a9359ccf3a.json');
const drivers = require('./drivers.json');


const path = require('path');

initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();

var app = express();

app.use(express.json());



var http = require('http'),
fs = require('fs');


// Serve static files from the /public directory
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', async function (req, res) {
	res.sendFile(path.join(__dirname, 'public', 'index.html'));
});




app.get('/update-cat-ids', async function (req, res) {

    const drivers = db.collection('drivers');

    const snapshot = await drivers.get();
    snapshot.forEach(async (doc) => {
        const driver = doc.data();
        
        const driverId = driver.id;


        //log document id
        console.log(doc.id);

        //update the cat field to be 39 for all drivers
        await doc.ref.update({ cat: "39", active: driver.active == true || driver.active == 1 ? true : false, id: doc.id.toString() });
        console.log(driverId);
            
    });

   res.status(200).send('Done');
});



app.post('/update-document', async (req, res) => {
    const { collection, docId, data } = req.body;
    if (!collection || !docId || !data) {
        res.status(400).send({ error: 'Missing required fields' });
        return;
    }
    try {
        await db.collection(collection).doc(docId).set(data, {merge:true} );
        res.status(200).send({ success: true });
    } catch (error) {
	throw error;
        res.status(500).send({ error: error.message });
    }
});


app.post('/delete-document', async (req, res) => {
    const { collection, docId } = req.body;
    if (!collection || !docId) {
        res.status(400).send({ error: 'Missing required fields' });
        return;
    }
    try {
        await db.collection(collection).doc(docId).delete();
        res.status(200).send({ success: true });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

var port = process.env.PORT || 3000;

var server = app.listen(port, function() {
  console.log('Express server listening on port ' + port);
});

// open cmd run server.js
// "node server.js"
// log:Express server listening on port 3000
