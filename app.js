
function saveProfile(){
 const profile = {
   name: document.getElementById('name').value,
   headline: document.getElementById('headline').value,
   education: document.getElementById('education').value,
   experience: document.getElementById('experience').value,
   skills: document.getElementById('skills').value,
   projects: document.getElementById('projects').value,
   certificates: document.getElementById('certificates').value,
   email: document.getElementById('email').value,
   linkedin: document.getElementById('linkedin').value,
   github: document.getElementById('github').value
 };
 localStorage.setItem('cvidProfile', JSON.stringify(profile));
 alert('Profile Saved');
}
function loadProfile(){
 const profile = JSON.parse(localStorage.getItem('cvidProfile'));
 if(!profile) return;
 for(const key in profile){
   const el = document.getElementById(key);
   if(el) el.value = profile[key];
 }
}
