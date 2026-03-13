from ytmusicapi import YTMusic
from dotenv import load_dotenv

yt=YTMusic()
d=yt.get_history()
print(d)