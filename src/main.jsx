import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App userData={{"name":"swathi mutyam","emailId":"swanithpidugu@gmail.com","phoneNo":"937562927","projects":[{"title":"wlaskd","description":"ddddd","technologies":[],"repoLink":"asda","_id":"68971ff581b5d7629842f78f"}],"resume":"","experiences":[{"companyName":"sri venkateswara university college of engineering","logo":"","role":"asd","description":"cx","technologies":["React"],"duration":"2months","_id":"68971ff581b5d7629842f790"}],"techStacks":["React"],"contactDetails":["www.github.com"],"codingProfiles":["www.leetcode.com"],"certifications":["ssdf"],"achievements":[{"title":"sdf","description":"dddd","_id":"68971ff581b5d7629842f791"}],"about":"dddd","profilePhoto":"http://res.cloudinary.com/dgthxi1sd/image/upload/v1754734552/evolumin/kjeunfbxr9nnzo2786gg.jpg","_id":"68971ff581b5d7629842f78e"}} />
  </StrictMode>,
)
