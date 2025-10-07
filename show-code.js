// to top
window.addEventListener('scroll', function(){
    var scroll = document.querySelector('.up');
    scroll.classList.toggle("active", window.scrollY > window.innerHeight)
})
function totop(){
    window.scrollTo({
        top: 0
    })
}


function imclk(sc){
    window.open(document.getElementById(sc).src, '_blank');
}
function getquote(quote){
    window.open(`book.html?name=${document.getElementById(quote).textContent.split(" ").join("+")}`, '_self');
}

// main func
window.addEventListener('load' , () => {
    const params = (new URL(document.location)).searchParams;
    const topic = params.get('topic');
    if (topic == 'kitchen-layouts'){
        document.getElementById('head-title').textContent = "KITCHEN LAYOUTS";
        document.getElementById('title').textContent = "From modular kitchens to custom designs, find layouts that perfectly balance beauty and practicality.";
        document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-living-room.jpg')";
        const namelist = ["", "Straight Kitchen", "L-Shaped Kitchen", "U-Shaped Kitchen", "Parallel / Galley", "Island Kitchen", "Peninsula Kitchen"];
        const prilist = ["", "All cabinets along one wall — perfect for small apartments.", "Counters on two walls — efficient and open.", "Three walls of storage — maximum space and workflow.", "Two counters facing each other with walkway.", "Free-standing island for prep, cooking, or dining.", "Island attached to wall/counter forming ‘G’ shape."];
        for (let i = 1; i < 11; i++) {
            document.getElementById(`ima${i}`).src = `source/living${i}.jpg`;
            document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
            document.getElementById(`pri${i}`).textContent = `${prilist[i]}`; 
        }
    }
    else if (topic == 'cabinet-finishes'){
        document.getElementById('head-title').textContent = "CABINET FINISHES";
        document.getElementById('title').textContent = "From matte to glossy, our cabinet finishes bring sophistication and resilience to your home.";
        document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-kitchen.jpg')";
        const namelist = ["", "Laminate", "Acrylic", "PU Finish", "Veneer", "Glass Finish", "Solid Wood"];
        const prilist = ["", "Durable, stylish and budget-friendly.", "Glossy, mirror-like luxury look.", "Seamless, premium, smooth coating.", "Real wood feel with natural grains.", "Bright, sleek and modern.", "Timeless durability and authenticity."];
        for (let i = 1; i < 11; i++) {
            document.getElementById(`ima${i}`).src = `source/kitchen${i}.jpg`;
            document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
            document.getElementById(`pri${i}`).textContent = `${prilist[i]}`;
        }
    }
    else if (topic == 'handles'){
        document.getElementById('head-title').textContent = "HANDLES";
        document.getElementById('title').textContent = "Handles designed to complement your cabinets while adding a touch of elegance.";
        document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-master-bedroom.jpg')";
        const namelist = ["", "Knob", "Bar Handle", "Profile Handle", "45° Handle", "Gola Profile", "Touch-to-Open"];
        const prilist = ["", "Classic, elegant and versatile.", "Modern, sleek and practical.", "Seamless handle-less design.", "Minimal, elegant 45° shutter edge grip.", "Invisible aluminium channel system.", "Push and open, no handles needed."];
        for (let i = 1; i < 11; i++) {
            document.getElementById(`ima${i}`).src = `source/master-bedroom${i}.jpg`;
            document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
            document.getElementById(`pri${i}`).textContent = `${prilist[i]}`;
        }
    }
    else if (topic == 'kitchen-accessories'){
        document.getElementById('head-title').textContent = "KITCHEN ACCESSORIES";
        document.getElementById('title').textContent = "Thoughtfully designed kitchen accessories for convenience, organization, and elegance.";
        document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-dining-room.jpg')";
        const namelist = ["", "Cutlery Trays", "Bottle Pull-Outs", "Tandem Drawers", "Corner Solutions", "Tall / Pantry Units", "Waste Bins"];
        const prilist = ["", "Neat organization for spoons and forks.", "Compact vertical storage for bottles.", "Strong drawers for cookware & plates.", "Magic corners, carousels and lemans units.", "Organized pull-outs for groceries.", "Pull-out bins with segregation options."];
        for (let i = 1; i < 11; i++) {
            document.getElementById(`ima${i}`).src = `source/dining-room${i}.jpg`;
            document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
            document.getElementById(`pri${i}`).textContent = `${prilist[i]}`;
        }
    }
    // else if (topic == 'kids-bedroom'){
    //     document.getElementById('head-title').textContent = "KID'S BEDROOM INTERIOR";
    //     document.getElementById('title').textContent = "Fun, cute, quirky—your little one's room should be all this, without compromising on safety, space and storage. Get inspired by our kid's bedroom designs.";
    //     document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-kids-bedroom.jpg')";
    //     const namelist = ["", "Kid's Room For Teenage Girl", "Simple Kid's Room With Accent Wall With Sea And CoralSshades", "Small Kid's Room With Huge Storage For Stationary And Toys", "Spacious Kid's Room With Yellow Colour Tones", "Canary Kids Bedroom Interior Design", "Kid's Room With Blue And Yellow Hues", "Navy Kids Bedroom Interior Design", "Artistic Kids Bedroom Interior Design", "Dignified Kids Bedroom Interior Design", "Atmospheric Kids Bedroom Interior Design"];
    //     const prilist = ["", "335,893", "424,124", "222,884", "298,468", "136,845", "86,771", "56,843", "49,652", "59,648", "75,462"];
    //     for (let i = 1; i < 11; i++) {
    //         document.getElementById(`ima${i}`).src = `source/kids-bedroom${i}.jpg`;
    //         document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
    //         document.getElementById(`pri${i}`).textContent = `₹${prilist[i]}`;
    //     }
    // }
    // else if (topic == 'bathroom'){
    //     document.getElementById('head-title').textContent = "BATHROOM INTERIOR";
    //     document.getElementById('title').textContent = "Dreaming of those spa-like bathrooms in hotels? We can give you the look you want! Browse through our stunning bathroom designs for some inspiration.";
    //     document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-bathroom.jpg')";
    //     const namelist = ["", "Spacious Bathroom With Black Flooring And Brown Wall Tiles", "Contemporary Convenience Max Bathroom", "Contemporary Spacious Bathroom", "Modern Spacious Bathroom With Vanity", "Spacious Bathroom With Maximum Storage", "Contemporary Bathroom With Contrasting Palette", "Modern Spacious Bathroom", "Compact, Modern Bathroom", "Contemporary Spacious Bathroom", "Modern Spacious Bathroom With Vanity"];
    //     const prilist = ["", "69,652", "78,553", "74,525", "46,724", "58,642", "64,298", "245,682", "75,688", "95,426", "86,462"];
    //     for (let i = 1; i < 11; i++) {
    //         document.getElementById(`ima${i}`).src = `source/bathroom${i}.jpg`;
    //         document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
    //         document.getElementById(`pri${i}`).textContent = `₹${prilist[i]}`;
    //     }
    // }
    // else if (topic == 'wardrobe'){
    //     document.getElementById('head-title').textContent = "WARDROBE INTERIOR";
    //     document.getElementById('title').textContent = "No matter how big or small your home is, you can never have enough of wardrobes and storage. Our modular wardrobes are available in a variety of sizes, materials and finishes—to suit your tastes and budget. Browse through our storage solutions.";
    //     document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-wardrobe.jpg')";
    //     const namelist = ["", "Mirrored Wardrobe With Storage Lofts", "Large Wooden Wardrobe With Glossy Finish", "Sliding Wardrobe With Small Seating Pocket", "Modern Sleek Wardrobe For A Compact Layout", "Swing And Sliding Wardrobe With Monochromatic Palette", "Fully Loaded Wardrobe With Dresser And Loft", "Full Height Wardrobe With Seemless Shutters", "Classic Style Wardrobe With White Tones", "Sleek Wardrobe With Long Handles", "Functional Wardrobe With Glossy Touch and Base Storage"];
    //     const prilist = ["", "228,866", "254,723", "347,399", "194,164", "300,397", "311,533", "81,221", "121,244", "227,555", "181,631"];
    //     for (let i = 1; i < 11; i++) {
    //         document.getElementById(`ima${i}`).src = `source/wardrobe${i}.jpg`;
    //         document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
    //         document.getElementById(`pri${i}`).textContent = `₹${prilist[i]}`;
    //     }
    // }
    // else if (topic == 'pooja-room'){
    //     document.getElementById('head-title').textContent = "POOJA ROOM INTERIOR";
    //     document.getElementById('title').textContent = "Your pooja room is the place that fills your home with spirituality and purity. Whether you want to design it traditionally as per vastu or give it a modern touch, we're here to help you. Here are a few pooja room designs to inspire you.";
    //     document.getElementById('bnr').style['background-image'] = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url('source/show-background-pooja-room.jpg')";
    //     const namelist = ["", "Contemporary, Multi-Functional Pooja Space", "Unique Contemporary Pooja Room", "Premium Pooja Room with Natural Lighting", "Classic Open Pooja Area", "Contemporary Pooja Room", "Classic Golden Pooja Room", "Traditional Pooja Room", "Pooja Room With Gold Leaf Walls", "Pooja Room With Blue Wall", "Unique Wooden Pooja Room"];
    //     const prilist = ["", "228,866", "254,723", "347,399", "194,164", "300,397", "311,533", "81,221", "121,244", "227,555", "181,631"];
    //     for (let i = 1; i < 11; i++) {
    //         document.getElementById(`ima${i}`).src = `source/pooja-room${i}.jpg`;
    //         document.getElementById(`hed${i}`).textContent = `${namelist[i]}`; 
    //         document.getElementById(`pri${i}`).textContent = `₹${prilist[i]}`;
    //     }
    }
)