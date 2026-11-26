import streamlit as st
import pandas as pd
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
import plotly.express as px
st.set_page_config(page_title='Iris Explorer',layout='wide')
st.title('Iris dataset explorer')
st.caption('A small, reproducible exploratory analysis prototype.')
data=load_iris(as_frame=True)
frame=data.frame.copy()
frame['species']=frame['target'].map(dict(enumerate(data.target_names)))
feature=st.selectbox('Inspect a feature',list(data.feature_names))
st.plotly_chart(px.histogram(frame,x=feature,color='species',barmode='overlay'),use_container_width=True)
components=PCA(n_components=2).fit_transform(frame[data.feature_names])
plot=pd.DataFrame({'PC1':components[:,0],'PC2':components[:,1],'species':frame['species']})
st.plotly_chart(px.scatter(plot,x='PC1',y='PC2',color='species'),use_container_width=True)
