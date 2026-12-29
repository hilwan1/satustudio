Family
https://21st.dev/community/sites/family.co

Rebuild the Family website (https://family.co/) in my React project from these 18 captured sections, top to bottom. Match the captured look exactly: layout, spacing, fonts, colors, images, responsiveness and motion. Only adapt them to my brand if I ask.

Each section's ZIP is its complete source. For every section:

1. Download the ZIP of each section and copy its whole src/section/ folder into my project as src/sections/<folder>/. Copy every file in it (.jsx, .js, .css, .json, .svg, .html, images). Skip the rest of the ZIP: it is the Vite scaffold the capture was built in.
2. Render the sections in this order, each inside a wrapper with its own class:
```jsx
import NavigationAndWalletHero from "./sections/navigation-and-wallet-hero/App.jsx"
import "./sections/navigation-and-wallet-hero/style.css"
import ExploreEthereum from "./sections/explore-ethereum/App.jsx"
import "./sections/explore-ethereum/style.css"
import SendReceiveAndSwap from "./sections/send-receive-and-swap/App.jsx"
import "./sections/send-receive-and-swap/style.css"
import WalletCapabilities from "./sections/wallet-capabilities/App.jsx"
import "./sections/wallet-capabilities/style.css"
import NftExperience from "./sections/nft-experience/App.jsx"
import "./sections/nft-experience/style.css"
import WatchWallets from "./sections/watch-wallets/App.jsx"
import "./sections/watch-wallets/style.css"
import UnderstandWalletActivity from "./sections/understand-wallet-activity/App.jsx"
import "./sections/understand-wallet-activity/style.css"
import WalletSecurity from "./sections/wallet-security/App.jsx"
import "./sections/wallet-security/style.css"
import OnboardingAndWallet from "./sections/onboarding-and-wallet/App.jsx"
import "./sections/onboarding-and-wallet/style.css"
import LatestFromFamily from "./sections/latest-from-family/App.jsx"
import "./sections/latest-from-family/style.css"
import DetailsAndRealTime from "./sections/details-and-real-time/App.jsx"
import "./sections/details-and-real-time/style.css"
import ProtectYourAssets from "./sections/protect-your-assets/App.jsx"
import "./sections/protect-your-assets/style.css"
import OrganiseYourWallet from "./sections/organise-your-wallet/App.jsx"
import "./sections/organise-your-wallet/style.css"
import SeeEverythingClearly from "./sections/see-everything-clearly/App.jsx"
import "./sections/see-everything-clearly/style.css"
import FriendsOfFamily from "./sections/friends-of-family/App.jsx"
import "./sections/friends-of-family/style.css"
import FrequentlyAskedQuestions from "./sections/frequently-asked-questions/App.jsx"
import "./sections/frequently-asked-questions/style.css"
import ExploreFamilyDownloadCall from "./sections/explore-family-download-call/App.jsx"
import "./sections/explore-family-download-call/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

export default () => (
  <>
    <div className="navigation-and-wallet-hero-root"><NavigationAndWalletHero /></div>
    <div className="explore-ethereum-root"><ExploreEthereum /></div>
    <div className="send-receive-and-swap-root"><SendReceiveAndSwap /></div>
    <div className="wallet-capabilities-root"><WalletCapabilities /></div>
    <div className="nft-experience-root"><NftExperience /></div>
    <div className="watch-wallets-root"><WatchWallets /></div>
    <div className="understand-wallet-activity-root"><UnderstandWalletActivity /></div>
    <div className="wallet-security-root"><WalletSecurity /></div>
    <div className="onboarding-and-wallet-root"><OnboardingAndWallet /></div>
    <div className="latest-from-family-root"><LatestFromFamily /></div>
    <div className="details-and-real-time-root"><DetailsAndRealTime /></div>
    <div className="protect-your-assets-root"><ProtectYourAssets /></div>
    <div className="organise-your-wallet-root"><OrganiseYourWallet /></div>
    <div className="see-everything-clearly-root"><SeeEverythingClearly /></div>
    <div className="friends-of-family-root"><FriendsOfFamily /></div>
    <div className="frequently-asked-questions-root"><FrequentlyAskedQuestions /></div>
    <div className="explore-family-download-call-root"><ExploreFamilyDownloadCall /></div>
    <div className="footer-root"><Footer /></div>
  </>
)
```
3. Install the npm packages the section files import that my project lacks.
4. Scope every section's CSS. This is required: each stylesheet sets global body, html and * rules and reuses class names (.primary, .hidden) that collide across sections. In each section's CSS files, wrap everything except @font-face and @keyframes in `@scope (.<folder>-root) { ... }`, change html, body and :root selectors to :scope, prefix @keyframes names (and their uses) with the folder name, and give each wrapper `isolation: isolate` so layers with a negative z-index stay above its background.
5. If my project uses Tailwind or another CSS reset, it strips browser defaults the section relies on (list markers, heading sizes, margins, img max-width). Restore them inside the wrapper, for example `:where(.<folder>-root) :where(ol, ul) { list-style: revert; margin: revert; padding: revert }`.
6. `?raw` imports (import markup from "./hero.html?raw") only work in Vite. Elsewhere, turn each such file into a JS module that exports its contents as a string, or use the bundler's raw loader.
7. In a TypeScript project, enable "allowJs" (or rename the .jsx files to .tsx). In Next.js, add "use client" to the section components and load them with next/dynamic and ssr: false if they touch window or document.
8. Open the page and compare each section with its screenshot side by side; fix every difference.

## 1. Navigation and wallet hero

Folder: src/sections/navigation-and-wallet-hero/, wrapper class: navigation-and-wallet-hero-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/01-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=53dbc9cbfa90c2cdc71adf868d232b53425e4a1eab498d6cfff8df07660a2f48&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-navigation-and-wallet-hero.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/01-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/01-section/preview.html

## 2. Explore Ethereum

Folder: src/sections/explore-ethereum/, wrapper class: explore-ethereum-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/02-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=5f2335450042b2a133ddba984e239c8a2d3cefe84aa6178505af883bbea22c14&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-explore-ethereum.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/02-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/02-section/preview.html

## 3. Send, receive, and swap

Folder: src/sections/send-receive-and-swap/, wrapper class: send-receive-and-swap-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/03-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=e7beb6bb7086843316aeeb316a8310e9ae901f525eebdf77406b4cecc9131a19&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-send-receive-and-swap.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/03-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/03-section/preview.html

## 4. Wallet capabilities

Folder: src/sections/wallet-capabilities/, wrapper class: wallet-capabilities-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/04-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=7ce21d49679917f30edd7fa6e2eb8589c7db38f0ae7eb1fcb1a4c9f0bd82e062&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-wallet-capabilities.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/04-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/04-section/preview.html

## 5. NFT experience

Folder: src/sections/nft-experience/, wrapper class: nft-experience-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/05-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=2049509258ef122bf6bf9f7475da5f26b258ec0f2a00b1ce580f28e0449b1af2&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-nft-experience.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/05-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/05-section/preview.html

## 6. Watch wallets

Folder: src/sections/watch-wallets/, wrapper class: watch-wallets-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/06-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=035f95970a10cb3f5e61418c7bf8f5a9ded5d9b552279871e0a945c0b0c28824&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-watch-wallets.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/06-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/06-section/preview.html

## 7. Understand wallet activity

Folder: src/sections/understand-wallet-activity/, wrapper class: understand-wallet-activity-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/07-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=8714ff973a45690fe0211b2fbdf6de8acac25e1bc59a47f44a59a32f5afdd899&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-understand-wallet-activity.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/07-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/07-section/preview.html

## 8. Wallet security

Folder: src/sections/wallet-security/, wrapper class: wallet-security-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/08-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=e93622fd5759939607bd000da9f0a3f61369899cc26c9c9bafd833d96204e8dc&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-wallet-security.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/08-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/08-section/preview.html

## 9. Onboarding and wallet management

Folder: src/sections/onboarding-and-wallet/, wrapper class: onboarding-and-wallet-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/09-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=6d8a5c050c6fc54162dd852da11893fd13fe2ba583f7e13af91ee1bee0961fd8&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-onboarding-and-wallet-management.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/09-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/09-section/preview.html

## 10. Latest from Family

Folder: src/sections/latest-from-family/, wrapper class: latest-from-family-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/10-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=d2e1bc1e5731e8ddce2ded0ae7b769762bf8b8afe237efd83014224c0af3259a&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-latest-from-family.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/10-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/10-section/preview.html

## 11. Details and real-time monitoring

Folder: src/sections/details-and-real-time/, wrapper class: details-and-real-time-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/11-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=1e3d17bdbf262e8f21464622b246b357fb7f737789716454d0ad37d2aa1e682b&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-details-and-real-time-monitoring.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/11-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/11-section/preview.html

## 12. Protect your assets

Folder: src/sections/protect-your-assets/, wrapper class: protect-your-assets-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/12-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=735cb65979be7092b5d17bbf7d0c7ccc188939f55a96449d7672e2a4dd77003d&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-protect-your-assets.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/12-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/12-section/preview.html

## 13. Organise your wallet

Folder: src/sections/organise-your-wallet/, wrapper class: organise-your-wallet-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/13-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=38a4458fff16086339331ce2636a193382a502f5a3a6404076288c64cd243f45&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-organise-your-wallet.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/13-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/13-section/preview.html

## 14. See everything clearly

Folder: src/sections/see-everything-clearly/, wrapper class: see-everything-clearly-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/14-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=b2c10d2b3938fa181cb1379f823e003d140ab0d6578e9a44b76b7f66a88b25a1&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-see-everything-clearly.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/14-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/14-section/preview.html

## 15. Friends of Family

Folder: src/sections/friends-of-family/, wrapper class: friends-of-family-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/15-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=71c01726cd60ca70364a3f36b70ae5d2e30ff9ddbc7ab279184119101ed77c76&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-friends-of-family.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/15-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/15-section/preview.html

## 16. Frequently asked questions

Folder: src/sections/frequently-asked-questions/, wrapper class: frequently-asked-questions-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/16-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=c30b1b7636c0fcd97c4b0b571e50a51e9fee20e5ddb07b89cb6963ccc2df8210&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-frequently-asked-questions.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/16-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/16-section/preview.html

## 17. Explore Family download call to action

Folder: src/sections/explore-family-download-call/, wrapper class: explore-family-download-call-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/17-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=d7626e3878ee59617063d01962077f9f4462d41933cbcb8b61c9a149e22bdd26&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-explore-family-download-call-to-action.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/17-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/17-section/preview.html

## 18. Footer

Folder: src/sections/footer/, wrapper class: footer-root
Source ZIP: https://21st-sites-review.c65c8ba13697ad2e3b97b0ccff517f03.r2.cloudflarestorage.com/sites-v1/source/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/18-section/source.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ec0fc1f90161d267f4db1a6b3ed2de2c%2F20261229%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20261229T172002Z&X-Amz-Expires=3600&X-Amz-Signature=721adb7ae2803af030e089858f9ba688e0a29a8657e69ce406d9c30a82e9b051&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%3D%22family-footer.zip%22&response-content-type=application%2Fzip&x-id=GetObject
Screenshot: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/18-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/b55b2b348e86ced176baa3807324427ef8de23e4263b1e251cba80e4d592e014/18-section/preview.html

The source links open for 1 hour. If one has expired, ask me to copy this prompt again (or call get_site_section again); it costs nothing more. If you cannot download these URLs, ask me to attach the ZIPs. Do not invent missing source or assets.

# Personal taste
Personal · v1