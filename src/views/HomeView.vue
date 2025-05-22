<script setup lang="ts">
import BorderButton from '@/components/atoms/BorderButton.vue';
import FillButton from '@/components/atoms/FillButton.vue';
import IconCircle from '@/components/icons/IconCircle.vue';

</script>

<template>
  <main>
    <section>
      <h1>Mijn concepten</h1>
      <ul>
        <li>
          <div class="top">
            <h2>Lorem ipsum dolor, sit amet consectetur adipisicing...</h2>
            <div class="status"><span>Goedgekeurd</span><IconCircle class="status-icon approved"></IconCircle></div>
          </div>
          <div class="center">
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, doloremque! Optio, eius ut quo magnam nisi, sunt praesentium minima inventore, quaerat perspiciatis a debiti...</p>
          </div>
          <div class="bottom">
            <div class="updated">
              Laatst bewerkt: 12 juni 2025 - 13:04
            </div>
            <div class="buttons">
              <BorderButton>Bewerk</BorderButton>
              <FillButton>Voorbeeld</FillButton>
            </div>
          </div>
        </li>
                <li>
          <div class="top">
            <h2>Lorem ipsum dolor, sit amet consectetur adipisicing...</h2>
            <div class="status"><span>In beoordeling</span><IconCircle class="status-icon in-review"></IconCircle></div>
          </div>
          <div class="center">
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, doloremque! Optio, eius ut quo magnam nisi, sunt praesentium minima inventore, quaerat perspiciatis a debiti...</p>
          </div>
          <div class="bottom">
            <div class="updated">
              Laatst bewerkt: 12 juni 2025 - 13:04
            </div>
            <div class="buttons">
              <BorderButton>Bewerk</BorderButton>
              <FillButton>Voorbeeld</FillButton>
            </div>
          </div>
        </li>
                <li>
          <div class="top">
            <h2>Lorem ipsum dolor, sit amet consectetur adipisicing...</h2>
            <div class="status"><span>Niet goedgekeurd</span><IconCircle class="status-icon not-approved"></IconCircle></div>
          </div>
          <div class="center">
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, doloremque! Optio, eius ut quo magnam nisi, sunt praesentium minima inventore, quaerat perspiciatis a debiti...</p>
          </div>
          <div class="bottom">
            <div class="updated">
              Laatst bewerkt: 12 juni 2025 - 13:04
            </div>
            <div class="buttons">
              <BorderButton>Bewerk</BorderButton>
              <FillButton>Voorbeeld</FillButton>
            </div>
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>

<style lang="scss" scoped>
  h1 {
    margin-bottom: 1rem;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;

    li {
    padding: 1rem;
    border: 2px solid var(--color-accent);
    border-radius: 10px;

    .top {
      display: flex;
      flex-direction: column-reverse;
      padding-bottom: .5rem;

      h2 {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--color-primary);
      }

      .status {
        display: flex;
        flex-direction: row;
        gap: .8rem;
        align-items: center;
        font-size: .9rem;
        text-transform: uppercase;

        span {
          font-weight: 300;
        }
      }

    }

    .center {
      max-width: 30rem;
      padding: 1rem 0;
      border-top: var(--border-grey-thin);
      border-bottom: var(--border-grey-thin);
      margin-bottom: 1rem;
    }

    .bottom {
      display: flex;
      flex-direction: column-reverse;

      .buttons {
        display: flex;
        gap: .5rem;

        button {
          flex: 1;
          box-shadow: none;
        }
      }

      .updated {
        margin-top: 1rem;
        font-size: .9rem;
      }
    }
  }
  }
</style>
