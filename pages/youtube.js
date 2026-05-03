export function renderYoutube() {
  return `
    <h2>YouTube Videos</h2>
    <div id="yt-loader" class="loader"></div>
    <div id="yt-grid" class="video-grid" hidden></div>
  `;
}

export async function initYoutube() {
  var res = await fetch('https://api.freeapi.app/api/v1/public/youtube/videos');
  var videos = (await res.json()).data.data;
  console.log(videos);

  var grid = document.getElementById('yt-grid');
  var html = '';
  for (var i = 0; i < videos.length; i++) {
    var v = videos[i].items;
    html += '<div class="video-card">';
    html += '<div class="thumb-wrap"><img src="' + v.snippet.thumbnails.high.url + '"></div>';
    html += '<div class="video-info">';
    html += '<div class="ch-avatar">' + v.snippet.channelTitle[0] + '</div>';
    html += '<div><div class="vid-title">' + v.snippet.title + '</div>';
    html += '<div class="vid-meta">' + v.snippet.channelTitle + ' • ' + v.statistics.viewCount + ' views</div>';
    html += '</div></div></div>';
  }
  grid.innerHTML = html;
  document.getElementById('yt-loader').hidden = true;
  grid.hidden = false;
}
