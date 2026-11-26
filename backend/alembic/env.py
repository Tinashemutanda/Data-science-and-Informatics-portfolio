import asyncio
from logging.config import fileConfig
from alembic import context
from sqlalchemy.ext.asyncio import async_engine_from_config
from sqlalchemy import pool
from app.config import settings
from app.db import Base
from app import models  # noqa: F401
config = context.config
config.set_main_option('sqlalchemy.url', settings.database_url.replace('%','%%'))
target_metadata = Base.metadata
def run_offline():
    context.configure(url=settings.database_url,target_metadata=target_metadata,literal_binds=True,dialect_opts={'paramstyle':'named'})
    with context.begin_transaction(): context.run_migrations()
def do_migrations(connection):
    context.configure(connection=connection,target_metadata=target_metadata)
    with context.begin_transaction(): context.run_migrations()
async def run_async():
    engine=async_engine_from_config(config.get_section(config.config_ini_section,{}),prefix='sqlalchemy.',poolclass=pool.NullPool)
    async with engine.connect() as connection: await connection.run_sync(do_migrations)
    await engine.dispose()
if context.is_offline_mode(): run_offline()
else: asyncio.run(run_async())
